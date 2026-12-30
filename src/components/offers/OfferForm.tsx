"use client";

import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { DatePicker } from "@/components/ui/DateRangePicker";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { SITE_URL } from "@/config/site";

// Ported from the hoteldiamond offer form; it posts to the same booking_mail.php contract.
const ENDPOINT = `${SITE_URL.replace(/\/$/, "")}/booking_mail.php`;
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

// en-CA formats as YYYY-MM-DD in the visitor's own timezone
const today = () => new Date().toLocaleDateString("en-CA");

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z.string().regex(/^[0-9+-]{7,15}$/, "Use 7 to 15 characters: digits, + or -"),
  checkin_date: z
    .string()
    .min(1, "Please choose a check-in date")
    .refine((date) => date >= today(), "Check-in date cannot be in the past"),
  message: z.string().min(10, "Please write at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

const box =
  "mt-1 h-12 w-full border border-golden-blue/20 bg-tulip-white px-4 outline-none transition-colors focus:border-golden-blue aria-invalid:border-red-700";
const stepper = "grid h-12 w-12 shrink-0 place-items-center bg-golden-blue text-tulip-white disabled:opacity-40";
const legend = "display-caps mb-3 flex w-full items-center gap-4 text-xl after:h-px after:flex-1 after:bg-golden-blue/20";

/** `rate` is per person; an offer without one is a plain enquiry with no total or payment. */
export default function OfferForm({ title, rate, endDate }: { title: string; rate: number; endDate: string }) {
  const [people, setPeople] = useState(1);
  const [payment, setPayment] = useState<"pay_now" | "pay_later">("pay_now");
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sent" | "failed" | "captcha">("idle");
  const [paymentHtml, setPaymentHtml] = useState("");
  const paymentRef = useRef<HTMLDivElement>(null);
  // bumping the key remounts the reCAPTCHA
  const [attempt, setAttempt] = useState(0);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onTouched", defaultValues: { checkin_date: "" } });

  // Pay Now: the server answers with a hidden form for the HBL gateway, which we have to submit ourselves.
  useEffect(() => {
    paymentRef.current?.querySelector<HTMLFormElement>('form[name="hblform"]')?.submit();
  }, [paymentHtml]);

  // the thank-you message fades out after 10 seconds
  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => setStatus("idle"), 10_000);
    return () => clearTimeout(timer);
  }, [status]);

  const onSubmit = async ({ name, ...values }: FormValues) => {
    if (!token) return setStatus("captcha");
    setStatus("idle");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          fullname: name,
          offer_title: title,
          // not shown to the visitor: the offer's end_date from the CMS
          checkout_date: endDate,
          "g-recaptcha-response": token,
          payment_type: rate > 0 ? payment : "pay_later",
          ...(rate > 0 && {
            no_of_people: String(people),
            adults_book: String(people),
            total__pax: String(people),
            room_price: rate.toFixed(2),
            total_amount: (people * rate).toFixed(2),
            currency: "USD",
          }),
        }),
      });
      const data = await res.json().catch(() => null);
      // the script says why in `message`, e.g. a failed reCAPTCHA check
      if (!res.ok) throw new Error(`Status ${res.status}: ${data?.message ?? "no message"}`);
      if (data?.payment_form && data?.payment_content) return setPaymentHtml(data.payment_content);
      // never report success when the visitor asked to pay and no payment page came back
      if (rate > 0 && payment === "pay_now") throw new Error("No payment form in the response");
      setStatus("sent");
      reset();
      setPeople(1);
    } catch (error) {
      console.error("Booking failed:", error);
      setStatus("failed");
    }
    // a token works only once
    setAttempt((n) => n + 1);
    setToken(null);
  };

  const error = (name: keyof FormValues) =>
    errors[name] && (
      <span role="alert" className="mt-1 block text-red-700">
        {errors[name]?.message}
      </span>
    );

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
        <fieldset>
          <legend className={legend}>Your stay</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {rate > 0 && (
              <div>
                <p id="offer-people">No. of people</p>
                <div role="group" aria-labelledby="offer-people" className="mt-1 flex">
                  <button type="button" aria-label="One person fewer" disabled={people <= 1} onClick={() => setPeople(people - 1)} className={stepper}>
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <output aria-live="polite" className="grid h-12 min-w-0 flex-1 place-items-center border-y border-golden-blue/20 bg-tulip-white text-xl font-semibold">
                    {people}
                  </output>
                  <button type="button" aria-label="One person more" onClick={() => setPeople(people + 1)} className={stepper}>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
            <div className={rate > 0 ? "" : "sm:col-span-2"}>
              <p>Check-in date *</p>
              <Controller
                name="checkin_date"
                control={control}
                render={({ field }) => <DatePicker value={field.value} onChange={field.onChange} className={box} />}
              />
              {error("checkin_date")}
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>Your details</legend>
          <div className="space-y-4">
            <label className="block">
              Full name *
              <input {...register("name")} aria-invalid={!!errors.name} className={box} />
              {error("name")}
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                Email *
                <input type="email" {...register("email")} aria-invalid={!!errors.email} className={box} />
                {error("email")}
              </label>
              <label className="block">
                Phone *
                <input
                  type="tel"
                  maxLength={15}
                  {...register("phone", { onChange: (e) => (e.target.value = e.target.value.replace(/[^0-9+-]/g, "")) })}
                  aria-invalid={!!errors.phone}
                  className={box}
                />
                {error("phone")}
              </label>
            </div>
            <label className="block">
              Message *
              <textarea {...register("message")} rows={3} aria-invalid={!!errors.message} className={`${box} h-auto! resize-none py-3`} />
              {error("message")}
            </label>
          </div>
        </fieldset>

        {SITE_KEY ? (
          <ReCAPTCHA key={attempt} sitekey={SITE_KEY} onChange={setToken} />
        ) : (
          <p role="alert">Online booking is not available yet. Please contact us by phone.</p>
        )}
        {status === "captcha" && <p role="alert" className="text-red-700">Please complete the reCAPTCHA.</p>}
        {status === "failed" && <p role="alert" className="text-red-700">Your booking was not sent. Please try again.</p>}

        {rate > 0 && (
          // the bill: what it costs and when to pay
          <div className="bg-golden-blue p-5 text-tulip-white">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="opacity-75">
                USD {rate.toFixed(2)} × {people} {people === 1 ? "person" : "people"}
              </p>
              <p className="display-caps text-3xl text-tulip-yellow">USD {(people * rate).toFixed(2)}</p>
            </div>
            <fieldset className="mt-4 grid grid-cols-2 gap-2 border-t border-dashed border-tulip-white/30 pt-4">
              <legend className="sr-only">Payment</legend>
              {(["pay_now", "pay_later"] as const).map((option) => (
                <label
                  key={option}
                  className="block border border-tulip-white/40 py-3 text-center font-semibold has-checked:border-tulip-yellow has-checked:bg-tulip-yellow has-checked:text-golden-blue has-focus-visible:outline-2"
                >
                  <input type="radio" name="payment" checked={payment === option} onChange={() => setPayment(option)} className="sr-only" />
                  {option === "pay_now" ? "Pay now" : "Pay later"}
                </label>
              ))}
            </fieldset>
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className="w-full bg-golden-blue py-4 font-semibold text-tulip-white disabled:opacity-50">
          {isSubmitting ? "Processing..." : "Proceed to booking"}
        </button>

        {/* always in the page, so screen readers announce the message when it arrives */}
        <div role="status">
          <AnimatePresence>
          {status === "sent" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-start gap-4 border-t-4 border-tulip-yellow bg-tulip-white p-5 md:p-6"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tulip-yellow text-golden-blue">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="display-caps text-2xl">Thank you</p>
                <p className="mt-2 leading-relaxed opacity-80">Your enquiry has been sent and we will contact you soon.</p>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </form>
      {/* our own server's payment form */}
      {paymentHtml && <div ref={paymentRef} dangerouslySetInnerHTML={{ __html: paymentHtml }} />}
    </>
  );
}
