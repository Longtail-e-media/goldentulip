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
      <Breadcrumb title="Contact Us" subtitle="Get In Touch" />
      <section className="theme-ivory pb-20 md:pb-28">
        <div className="mx-auto grid max-w-[88rem] px-6 lg:grid-cols-[2fr_3fr] lg:px-[6vw]">
          <ContactInfo />
          <div className="min-w-0 border border-golden-blue/15 p-8 md:p-12">
            <h4 className="section-title mb-8 text-xl!">Send a message</h4>
            <ContactForm />
          </div>
        </div>
      </section>
      <MapEmbed />
    </main>
  );
}
