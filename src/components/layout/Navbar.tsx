"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import AgendaDirecta from "@/components/ui/AgendaDirecta";
import { trackCTAClick, trackMobileMenuOpen } from "@/lib/analytics";
import Logo from "@/components/ui/Logo";

const comunes = [
  { label: "Evaluación", href: "/evaluacion" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Labs", href: "/labs" },
];

const inicio = [
  { label: "Cómo funciona", href: "#enfoque" },
  { label: "Simulador", href: "/simulador" },
  { label: "Rubros", href: "#rubros" },
  { label: "Servicios", href: "#servicios" },
  ...comunes,
];

const simulador = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Simulador", href: "#capacidad" },
  { label: "Demo de turnos", href: "#demo" },
  ...comunes,
  { label: "Servicios", href: "/#servicios" },
];

const navItems = [
  { label: "Soluciones", href: "/#abanico" },
  { label: "Rubros", href: "/#rubros" },
  { label: "Servicios", href: "/#servicios" },
  ...comunes,
  { label: "Blog", href: "/blog" },
];

function isLinkActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || window.location.protocol === "file:") return;
    const recuperarAncla = () => {
      if (["#capacidad", "#demo"].includes(window.location.hash)) {
        window.location.replace("/simulador" + window.location.hash);
      }
    };
    recuperarAncla();
    window.addEventListener("hashchange", recuperarAncla);
    return () => window.removeEventListener("hashchange", recuperarAncla);
  }, [pathname]);

  // Close on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync con sistema externo (router pathname): cerrar menú mobile en navegación
    setMobileOpen(false);
  }, [pathname]);

  const toggleMobile = () => {
    setMobileOpen((prev) => {
      const next = !prev;
      if (next) trackMobileMenuOpen();
      return next;
    });
  };

  const catalogo = pathname === "/servicios/ia-por-rubro" || pathname === "/evaluacion";
  if (pathname === "/" || pathname === "/simulador" || catalogo) {
    const enlaces = catalogo ? [
      { label: "Inicio", href: "/#inicio" },
      { label: "Cómo funciona", href: "/#enfoque" },
      { label: "Simulador", href: "/simulador" },
      { label: "Servicios", href: "/#servicios" },
      ...comunes,
    ] : pathname === "/" ? inicio : simulador;
    return (
      <nav className="navegacion" aria-label="Principal" data-scroll={scrolled}
        onKeyDown={e => {
          if (e.key === "Escape" && mobileOpen) {
            setMobileOpen(false);
            document.getElementById("menu-inicio")?.focus();
          }
        }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMobileOpen(false); }}>
        <a href={pathname === "/" ? "#inicio" : "/#inicio"} title="Ir al inicio" onClick={() => setMobileOpen(false)}><Logo alto={36} /></a>
        <div className="enlaces">
          {enlaces.map(i => <a key={i.href} href={i.href} aria-current={pathname === i.href ? "page" : undefined}>{i.label}</a>)}
        </div>
        <AgendaDirecta location="navbar" className="conversar" onBeforeOpen={() => setMobileOpen(false)}>
          Hablemos <ArrowUpRight size={18} aria-hidden />
        </AgendaDirecta>
        <button id="menu-inicio" onClick={toggleMobile} aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen} aria-controls="enlaces-inicio">
          {mobileOpen ? <X /> : <Menu />}
        </button>
        <div id="enlaces-inicio" hidden={!mobileOpen}>
          {[...enlaces, { label: "Blog", href: "/blog" }].map(i =>
            <a key={i.href} href={i.href} onClick={() => setMobileOpen(false)}>{i.label}<ArrowUpRight size={18} aria-hidden /></a>)}
        </div>
      </nav>
    );
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border transition-shadow duration-200 ${
        scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.05)]" : ""
      }`}
    >
      <div className="container-wide flex items-center justify-between h-16">
        <Link
          href="/"
          aria-label="0kbot — inicio"
          onClick={() => trackCTAClick("logo", "navbar")}
          className="group inline-flex items-center rounded-md transition-opacity hover:opacity-90"
        >
          <Logo alto={30} />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const active = isLinkActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  active
                    ? "text-primary bg-primary/8 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <AgendaDirecta
            location="navbar_desktop"
            className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:bg-primary/90 transition-colors shadow-sm"
          >
            Agendar 30 min
          </AgendaDirecta>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 -mr-2 text-foreground rounded-md hover:bg-muted/50 transition-colors"
          onClick={toggleMobile}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <LazyMotion features={domAnimation}>
        <AnimatePresence>
          {mobileOpen && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-background border-b border-border overflow-hidden"
            >
              <div className="container-wide py-5 flex flex-col gap-2 max-h-[calc(100dvh-64px)] overflow-y-auto">
                {navItems.map((item) => {
                  const active = isLinkActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-4 py-3 text-sm font-medium rounded-xl transition-colors flex items-center justify-between ${
                        active
                          ? "bg-primary/8 text-primary font-semibold"
                          : "bg-muted/40 text-foreground hover:bg-muted/70"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="text-muted-foreground">→</span>
                    </Link>
                  );
                })}
                <AgendaDirecta
                  location="navbar_mobile"
                  className="mt-2 px-5 py-3.5 bg-primary text-primary-foreground text-sm font-semibold rounded-xl hover:bg-primary/90 transition-colors text-center w-full shadow-sm"
                >
                  Agendar 30 min
                </AgendaDirecta>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </LazyMotion>
    </nav>
  );
}
