"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ReCAPTCHA from "react-google-recaptcha";
import { Check, Minus, Plus, X } from "lucide-react";
import { SITE_URL } from "@/config/site";
import { DatePicker } from "@/components/ui/DateRangePicker";
import PhotoFrame from "@/components/ui/PhotoFrame";

// Same fields and mail script as the hoteldiamond hall enquiry.
const ENDPOINT = `${SITE_URL.replace(/\/$/, "")}/enquery_mail_hall.php`;
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const SLOTS = ["Morning (6 AM – 12 PM)", "Day (12 PM – 6 PM)", "Evening (6 PM – 10 PM)"];

const schema = z.object({
  full_name: z.string().min(2, "Please enter your name"),
  event_name: z.string().min(2, "Please name your event"),
  email: z.email("Please enter a valid email"),
  phone: z.string().regex(/^[0-9+-]{7,15}$/, "Use 7 to 15 characters: digits, + or -"),
  schedule_slot: z.string("Please choose a time").min(1, "Please choose a time"),
  event_date: z.string().min(1, "Please choose a date"),
  pax: z.string().regex(/^[1-9]\d*$/, "Please enter the number of guests"),
  address: z.string().optional(),
  special_request: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

// Letters and other symbols are dropped as they are typed or pasted.
const cleanPhone = (e: React.ChangeEvent<HTMLInputElement>) => {
  e.target.value = e.target.value.replace(/[^0-9+-]/g, "");
};

type Input = { name: keyof FormValues; label: string; type?: string; wide?: boolean };

const groups: { title: string; inputs: Input[] }[] = [
  {
    title: "About you",
    inputs: [
      { name: "full_name", label: "Full name" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Address" },
    ],
  },
  {
    title: "Your event",
    inputs: [
      { name: "event_name", label: "Event name", wide: true },
      { name: "event_date", label: "Event date", type: "date" },
      { name: "pax", label: "Guests", type: "number" },
    ],
  },
];

// Filled boxes with a yellow underline on focus.
const box =
  "mt-1 w-full border-b-2 border-transparent bg-mist px-4 py-3 outline-none transition-colors focus:border-tulip-yellow-dim focus:bg-mist-deep aria-invalid:border-red-700";

const step = "grid w-12 shrink-0 place-items-center bg-mist transition-colors hover:bg-golden-blue hover:text-tulip-white";

const star = <span aria-hidden="true" className="text-red-700"> *</span>;

function EnquiryForm({ hallName }: { hallName: string }) {
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sent" | "failed" | "captcha">("idle");
  const [attempt, setAttempt] = useState(0);
  const {
    register,
    control,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onTouched", defaultValues: { event_date: "", pax: "1" } });

  const thanks = useRef<HTMLDivElement>(null);

  // the thank-you message is scrolled into view, then fades out after 5 seconds
  useEffect(() => {
    if (status !== "sent") return;
    thanks.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const timer = setTimeout(() => setStatus("idle"), 5_000);
    return () => clearTimeout(timer);
  }, [status]);

  const onSubmit = async (values: FormValues) => {
    if (!token) return setStatus("captcha");
    setStatus("idle");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, package_name: hallName, "g-recaptcha-response": token }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      // the script reports failures with HTTP 200 and {"status":"error"}
      const data = await res.json().catch(() => null);
      if (data?.status === "error") throw new Error(data.message);
      setStatus("sent");
      reset();
    } catch (error) {
      console.error("Enquiry failed:", error);
      setStatus("failed");
    }
    // a token works only once: show a fresh reCAPTCHA
    setToken(null);
    setAttempt((n) => n + 1);
  };

  const addGuests = (by: number) =>
    setValue("pax", String(Math.max(1, Math.trunc(Number(getValues("pax")) || 0) + by)), { shouldValidate: true });

  const error = (name: keyof FormValues) =>
    errors[name] && (
      <span role="alert" className="mt-1 block text-red-700">
        {errors[name]?.message}
      </span>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      {groups.map((group) => (
        <fieldset key={group.title} className="grid gap-4 sm:grid-cols-2">
          <legend className="display-caps mb-4 text-2xl">{group.title}</legend>
          {group.inputs.map((input) =>
            input.type === "date" ? (
              // not a <label>: it would forward clicks inside the calendar to the field's button
              <div key={input.name} role="group" aria-labelledby={`enquiry-${input.name}`}>
                <span id={`enquiry-${input.name}`}>
                  {input.label}
                  {star}
                </span>
                <Controller
                  name={input.name}
                  control={control}
                  render={({ field }) => <DatePicker value={field.value ?? ""} onChange={field.onChange} className={`${box} w-full`} />}
                />
                {error(input.name)}
              </div>
            ) : input.type === "number" ? (
              // not a <label>: it would forward clicks on its text to the first button
              <div key={input.name}>
                <label htmlFor={`enquiry-${input.name}`}>
                  {input.label}
                  {star}
                </label>
                <div className="mt-1 flex gap-1">
                  <button type="button" aria-label="Remove a guest" onClick={() => addGuests(-1)} className={step}>
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    id={`enquiry-${input.name}`}
                    type="number"
                    min={1}
                    {...register(input.name)}
                    aria-required
                    aria-invalid={!!errors[input.name]}
                    // the -/+ buttons replace the browser's spinner arrows
                    className={`${box} mt-0! min-w-0 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
                  />
                  <button type="button" aria-label="Add a guest" onClick={() => addGuests(1)} className={step}>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {error(input.name)}
              </div>
            ) : (
            <label key={input.name} className={`block ${input.wide ? "sm:col-span-2" : ""}`}>
              {input.label}
              {input.name !== "address" && star}
              <input
                type={input.type ?? "text"}
                {...register(input.name, input.name === "phone" ? { onChange: cleanPhone } : undefined)}
                aria-required={input.name !== "address"}
                maxLength={input.name === "phone" ? 15 : undefined}
                aria-invalid={!!errors[input.name]}
                className={box}
              />
              {error(input.name)}
            </label>
            )
          )}
        </fieldset>
      ))}

      <fieldset>
        <legend className="mb-2">Time{star}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {SLOTS.map((slot) => {
            const [name, hours] = slot.split(" (");
            return (
              <label
                key={slot}
                className="relative block bg-mist px-3 py-3 text-center transition-colors has-checked:bg-golden-blue has-checked:text-tulip-white has-focus-visible:outline-2 has-focus-visible:outline-tulip-yellow-dim"
              >
                <input type="radio" value={slot} {...register("schedule_slot")} className="sr-only" />
                <span className="display-caps block text-xl">{name}</span>
                <span className="block opacity-75">{hours.replace(")", "")}</span>
              </label>
            );
          })}
        </div>
        {error("schedule_slot")}
      </fieldset>

      <label className="block">
        Special requests
        <textarea {...register("special_request")} rows={3} className={`${box} resize-none`} />
      </label>

      <div>
        {SITE_KEY ? (
          <ReCAPTCHA key={attempt} sitekey={SITE_KEY} onChange={setToken} />
        ) : (
          <p role="alert">Online enquiry is not available yet. Please use WhatsApp.</p>
        )}
        {status === "captcha" && <p role="alert" className="mt-2 text-red-700">Please complete the reCAPTCHA.</p>}
        {status === "failed" && <p role="alert" className="mt-2 text-red-700">Your enquiry was not sent. Please try again.</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-golden-blue py-4 font-semibold text-tulip-white transition-colors hover:bg-tulip-yellow hover:text-golden-blue disabled:opacity-50"
      >
        {isSubmitting ? "Sending..." : "Send enquiry"}
      </button>

      {/* always in the page, so screen readers announce the message when it arrives */}
      <div role="status" ref={thanks}>
        <AnimatePresence>
          {status === "sent" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-start gap-4 border-t-4 border-tulip-yellow bg-mist p-5 md:p-6"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tulip-yellow text-golden-blue">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="display-caps text-2xl">Thank you</p>
                <p className="mt-2 leading-relaxed opacity-80">Your enquiry has been sent and we will get back to you soon.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

/** "Send enquiry" button that opens the hall form in a popup. */
export default function EventEnquiry({ hallName, image }: { hallName: string; image?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const overflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn-primary-light w-full px-3!">
        Send enquiry
      </button>
      {/* portaled: the sticky sidebar would trap the overlay under the navbar. Not a <dialog>,
          whose top layer would cover the reCAPTCHA challenge. */}
      {open &&
        createPortal(
          <div className="fixed inset-0 z-70 flex items-center justify-center bg-golden-blue/80 p-4 backdrop-blur-sm">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Enquiry for ${hallName}`}
              className="animate-scale-in relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-tulip-white text-golden-blue lg:grid-cols-[2fr_3fr] lg:overflow-hidden"
            >
              <button
                type="button"
                autoFocus
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center bg-tulip-yellow text-golden-blue"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* the hall itself, beside the form */}
              <div className="relative flex min-h-56 items-end bg-golden-blue text-tulip-white">
                <PhotoFrame src={image} alt={hallName} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-golden-blue via-golden-blue/50 to-transparent" />
                <div className="relative p-6 md:p-10">
                  <p className="font-display mb-2 text-xl italic text-tulip-yellow">Plan your event at</p>
                  <h2 className="section-title text-[clamp(2rem,4vw,3.5rem)]!">{hallName}</h2>
                </div>
              </div>

              <div className="min-h-0 p-6 md:p-10 lg:max-h-[92vh] lg:overflow-y-auto">
                <EnquiryForm hallName={hallName} />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
