"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// WhatsApp and back-to-top, stacked in the bottom-right corner.
export default function FloatingActions({ whatsapp, aboveBar }: { whatsapp: string; aboveBar: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    // aboveBar: clear the phone bottom bar
    <div className={`fixed right-4 z-40 flex flex-col gap-3 md:right-6 md:bottom-6 ${aboveBar ? "bottom-20" : "bottom-4"}`}>
      <button
        type="button"
        aria-label="Scroll to top"
        // the CSS keeps it unfocusable while hidden
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        className={`grid h-12 w-12 place-items-center bg-golden-blue text-tulip-white shadow-lg transition-all duration-300 ${scrolled ? "visible opacity-100" : "invisible translate-y-2 opacity-0"}`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid h-12 w-12 place-items-center bg-[#25d366] text-white shadow-lg"
        >
          <i className="fa-brands fa-whatsapp text-2xl" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
