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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <input
            {...register("name")}
            placeholder="Full Name"
            className="field"
          />
          {errors.name && <p className="text-base text-golden-blue-alt mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <input
            {...register("phone")}
            placeholder="Phone Number"
            className="field"
          />
          {errors.phone && <p className="text-base text-golden-blue-alt mt-1">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <input
          {...register("email")}
          placeholder="Email Address"
          className="field"
        />
        {errors.email && <p className="text-base text-golden-blue-alt mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <textarea
          {...register("message")}
          placeholder="Your Message"
          rows={5}
          className="field resize-none"
        />
        {errors.message && <p className="text-base text-golden-blue-alt mt-1">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary mt-4">
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
