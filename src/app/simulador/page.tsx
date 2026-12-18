import Link from "next/link";
import type { Metadata } from "next";
import CapacidadSection from "@/components/home/CapacidadSection";
import DemoPreviewSection from "@/components/home/DemoPreviewSection";
import "@/components/home/micelio.css";

export const metadata: Metadata = {
  title: "Simulador de operación y turnos",
  description: "Estima cuántas horas podrías recuperar al mes en reportes, pedidos o atención y prueba el optimizador de turnos con datos de ejemplo.",
  alternates: { canonical: "https://0kbot.com/simulador" },
};

export default function SimuladorPage() {
  return (
    <div className="inicio-micelio pagina-simulador">
      <div className="rutas-simulador">
        <Link href="/#inicio" prefetch={false}>← Volver al inicio</Link>
        <a href="#demo">Ver demo de turnos ↓</a>
      </div>
      <CapacidadSection />
      <DemoPreviewSection />
    </div>
  );
}
