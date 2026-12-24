import type { Metadata } from "next";
import "@/components/home/micelio.css";
import Evaluacion from "./Evaluacion";

const title = "Evaluación de madurez digital e IA por rubro";
const description = "Explora ideas por rubro, pide orientación o agenda una conversación sobre tu proyecto. Sin registro.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://0kbot.com/evaluacion" },
  openGraph: { title, description, url: "https://0kbot.com/evaluacion", locale: "es_CL", type: "website" },
};

export default function Page() {
  return <Evaluacion />;
}
