import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import MapEmbed from "@/components/contact/MapEmbed";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("contact", { title: "Contact Us" }, "/contact");
}

export default function ContactPage() {
  return (
    <main id="main-content">
      <Breadcrumb title="Contact Us" subtitle="Get In Touch" crumbs={[{ label: "Contact" }]} />
      <section className="theme-ivory pb-24 md:pb-40">
        <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
          <ContactInfo />
          <div className="grid md:grid-cols-2 gap-14 md:gap-[6vw]">
            <MapEmbed />
            <div>
              <p className="section-label mb-5 opacity-70">Send a Message</p>
              <h2 className="section-title text-[clamp(2.25rem,4.4vw,4.25rem)]! mb-10">We&apos;d Love to Hear From You</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
