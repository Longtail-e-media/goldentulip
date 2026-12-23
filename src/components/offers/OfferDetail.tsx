"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PhotoFrame from "@/components/ui/PhotoFrame";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { Offer } from "@/types/content";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
}

interface OfferDetailProps {
  offer: Offer;
  otherOffers: Offer[];
}

export default function OfferDetail({ offer, otherOffers }: OfferDetailProps) {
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

  return (
    <>
      <Breadcrumb
        title={offer.title}
        subtitle="Special Offer"
        crumbs={[{ label: "Offers", href: "/offers" }, { label: offer.title }]}
      />

      <section className="theme-ivory pb-24 md:pb-40">
        <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw] grid lg:grid-cols-2 gap-14 lg:gap-[7vw] items-start">
          <div>
            <div className="frame-leaf relative aspect-3/4 w-full max-w-md mx-auto bg-mist-deep mb-12">
              <PhotoFrame src={offer.image} alt={offer.title} fill sizes="(min-width: 1024px) 28rem, 100vw" className="object-cover" priority />
            </div>

            <p className="section-label text-base! opacity-70 mb-4">
              {formatDate(offer.startDate)} &ndash; {formatDate(offer.endDate)}
            </p>
            {offer.price > 0 && (
              <p className="display-caps text-[clamp(1.75rem,2.6vw,2.5rem)] mb-6">${offer.price} <span className="section-label text-base! opacity-60">/ night</span></p>
            )}
            <p className="subtitle opacity-80">{offer.description}</p>
          </div>

          <div className="lg:sticky lg:top-28 theme-sand p-8 md:p-12">
            <p className="section-label mb-4 opacity-70">Reserve Your Stay</p>
            <h2 className="section-title text-[clamp(2rem,3.4vw,3.25rem)]! mb-8">Interested in this offer?</h2>

            {submitted ? (
              <p className="section-label text-base!">
                Thank you &mdash; your enquiry has been received. We&apos;ll be in touch shortly.
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <input {...register("name")} placeholder="Full Name" className="field" />
                  {errors.name && <p className="text-base text-golden-blue-alt mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <input {...register("email")} placeholder="Email Address" className="field" />
                  {errors.email && <p className="text-base text-golden-blue-alt mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <input {...register("phone")} placeholder="Phone Number" className="field" />
                  {errors.phone && <p className="text-base text-golden-blue-alt mt-1">{errors.phone.message}</p>}
                </div>
                <textarea {...register("message")} placeholder="Message (optional)" rows={3} className="field resize-none" />
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                  {isSubmitting ? "Sending..." : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {otherOffers.length > 0 && (
        <section className="theme-sand py-24 md:py-40">
          <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
            <div className="text-center mb-14 md:mb-24">
              <p className="section-label mb-6 opacity-70">Continue</p>
              <h2 className="section-title text-[clamp(2.75rem,8vw,8rem)]!">Other Offers</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-14 md:gap-10">
              {otherOffers.map((o) => (
                <Link key={o.slug} href={`/offers/${o.slug}`} className="block text-center">
                  <div className="frame-leaf img-zoom relative aspect-3/4">
                    <PhotoFrame src={o.image} alt={o.title} fill sizes="(min-width: 768px) 28vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="display-caps text-[clamp(1.6rem,2.3vw,2.2rem)] mt-6">{o.title}</h3>
                  {o.price > 0 && <p className="section-label text-base! opacity-60 mt-2">From ${o.price} / night</p>}
                </Link>
              ))}
            </div>
            <div className="text-center mt-16 md:mt-24">
              <Link href="/offers" className="btn-primary">
                All Offers
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
