"use client";
import WhatsAppLink from "@/components/ui/WhatsAppLink";

import { useEffect, useState } from "react";
import ContactModal from "./ContactModal";
import { trackCTAClick } from "@/lib/analytics";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const ctaEl = document.getElementById("contacto");
    const simuladorEl = document.getElementById("capacidad");
    let simuladorVisible = false;
    const footerEl = document.querySelector("footer");
    let ctaSectionVisible = false;
    let footerVisible = false;

    const sectionObserver =
      ctaEl || footerEl || simuladorEl
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.target === ctaEl) ctaSectionVisible = entry.isIntersecting;
                if (entry.target === simuladorEl) simuladorVisible = entry.isIntersecting;
                if (entry.target === footerEl) footerVisible = entry.isIntersecting;
              }
              update();
            },
            { threshold: 0.05 }
          )
        : null;

    if (ctaEl && sectionObserver) sectionObserver.observe(ctaEl);
    if (simuladorEl && sectionObserver) sectionObserver.observe(simuladorEl);
    if (footerEl && sectionObserver) sectionObserver.observe(footerEl);

    function update() {
      setVisible(window.scrollY > 300 && !ctaSectionVisible && !footerVisible && !simuladorVisible);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      sectionObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden transition-all duration-300 ease-out ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{ width: "90%" }}
        aria-hidden={!visible}
        inert={!visible || undefined}
      >
        <div className="flex gap-2">
          <button
            onClick={() => { trackCTAClick("floating_cta", "floating"); setIsOpen(true); }}
            aria-label="Agendar 30 minutos"
            className="flex-1 px-5 py-4 bg-primary text-primary-foreground rounded-md font-semibold font-sans text-sm shadow-lg hover:bg-primary/90 transition-colors"
          >
            Agendar 30 minutos →
          </button>
          <WhatsAppLink
            ctaName="floating_whatsapp"
            location="floating"
            aria-label="Escribir por WhatsApp"
            className="px-4 py-4 bg-white text-primary border border-primary/30 rounded-md font-semibold font-sans text-sm shadow-lg"
          >
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>
      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
