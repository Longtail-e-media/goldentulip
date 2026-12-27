"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  message: z.string().min(5, "Please enter a short message"),
});

type FormValues = z.infer<typeof schema>;

// Filled boxes with a yellow underline on focus, as in the hall enquiry form.
const box =
  "mt-1 w-full border-b-2 border-transparent bg-mist px-4 py-3 outline-none transition-colors focus:border-tulip-yellow-dim focus:bg-mist-deep aria-invalid:border-red-700";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  // No CMS/enquiry backend yet — this simulates a submit. Wire this up to a
  // real endpoint once one exists.
  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="section-label text-base!">
        Thank you for reaching out &mdash; we&apos;ll get back to you shortly.
      </p>
    );
  }

  const fields = [
    { name: "name", label: "Full name", type: "text", wide: false },
    { name: "phone", label: "Phone number", type: "tel", wide: false },
    { name: "email", label: "Email address", type: "email", wide: true },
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
          <input type={field.type} {...register(field.name)} aria-invalid={!!errors[field.name]} className={box} />
          {error(field.name)}
        </label>
      ))}
      <label className="block sm:col-span-2">
        Your message
        <textarea {...register("message")} rows={5} aria-invalid={!!errors.message} className={`${box} resize-none`} />
        {error("message")}
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-golden-blue py-4 font-semibold text-tulip-white transition-colors hover:bg-tulip-yellow hover:text-golden-blue disabled:opacity-50 sm:col-span-2"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
