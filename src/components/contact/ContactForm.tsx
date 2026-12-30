"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CircleCheck } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { SITE_URL } from "@/config/site";

// PHP mail script on the backend; it verifies the reCAPTCHA token and picks the recipient.
const ENDPOINT = `${SITE_URL}/enquery_mail_contact.php`;
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z.string().regex(/^[0-9+-]{6,14}$/, "Use 6 to 14 characters: digits, + or -"),
  address: z.string().min(3, "Please enter your address"),
  message: z.string().min(5, "Please enter a short message"),
});

type FormValues = z.infer<typeof schema>;

// Letters and other symbols are dropped as they are typed or pasted.
const cleanPhone = (e: React.ChangeEvent<HTMLInputElement>) => {
  e.target.value = e.target.value.replace(/[^0-9+-]/g, "");
};

// Filled boxes with a yellow underline on focus, as in the hall enquiry form.
const box =
  "mt-1 w-full border-b-2 border-transparent bg-mist px-4 py-3 outline-none transition-colors focus:border-tulip-yellow-dim focus:bg-mist-deep aria-invalid:border-red-700";

const star = <span aria-hidden="true" className="text-red-700"> *</span>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [needsCaptcha, setNeedsCaptcha] = useState(false);
  const [failed, setFailed] = useState(false);
  // bumped after each send to remount the reCAPTCHA unticked
  const [attempt, setAttempt] = useState(0);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    if (!token) return setNeedsCaptcha(true);
    setSubmitted(false);
    setFailed(false);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, "g-recaptcha-response": token }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setSubmitted(true);
      reset(); // only on success, so a failed send keeps what was typed
    } catch (error) {
      console.error("Enquiry failed:", error);
      setFailed(true);
    }
    // a token is accepted only once, whether or not the send worked
    setToken(null);
    setNeedsCaptcha(false);
    setAttempt((n) => n + 1);
  };

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => setSubmitted(false), 6000);
    return () => clearTimeout(timer);
  }, [submitted]);

  const fields = [
    { name: "name", label: "Full name", type: "text", wide: false },
    { name: "phone", label: "Phone number", type: "tel", wide: false },
    { name: "email", label: "Email address", type: "email", wide: false },
    { name: "address", label: "Address", type: "text", wide: false },
  ] as const;

  const error = (name: keyof FormValues) =>
    errors[name] && (
      <span role="alert" className="mt-1 block text-red-700">
        {errors[name]?.message}
      </span>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => (
        <label key={field.name} className={`block ${field.wide ? "sm:col-span-2" : ""}`}>
          {field.label}
          {field.name !== "address" && star}
          <input
            type={field.type}
            {...register(field.name, field.name === "phone" ? { onChange: cleanPhone } : undefined)}
            aria-required={field.name !== "address"}
            maxLength={field.name === "phone" ? 14 : undefined}
            aria-invalid={!!errors[field.name]}
            className={box}
          />
          {error(field.name)}
        </label>
      ))}
      <label className="block sm:col-span-2">
        Your message
        {star}
        <textarea aria-required {...register("message")} rows={5} aria-invalid={!!errors.message} className={`${box} resize-none`} />
        {error("message")}
      </label>
      <div className="sm:col-span-2">
        {SITE_KEY ? (
          <ReCAPTCHA key={attempt} sitekey={SITE_KEY} onChange={setToken} />
        ) : (
          <p role="alert">The form is not available yet. Please call or email us.</p>
        )}
        {needsCaptcha && !token && <p role="alert" className="mt-2 text-red-700">Please complete the reCAPTCHA.</p>}
        {failed && <p role="alert" className="mt-2 text-red-700">Your message was not sent. Please try again, or call or email us.</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-golden-blue py-4 font-semibold text-tulip-white transition-colors hover:bg-tulip-yellow hover:text-golden-blue disabled:opacity-50 sm:col-span-2"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
      {/* always in the page, so screen readers announce the text when it appears */}
      <div role="status" className="sm:col-span-2">
        {submitted && (
          <p className="animate-scale-in flex items-center gap-3 border-l-4 border-green-600 bg-green-50 px-5 py-4 text-green-800">
            <CircleCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
            Thank you for reaching out &mdash; we&apos;ll get back to you shortly.
          </p>
        )}
      </div>
    </form>
  );
}
