import FAQAccordion from "@/components/ui/FAQAccordion";
import { FAQ_HOME } from "@/lib/faq-home";


export default function FAQSection() {
  return (
    <section id="preguntas" aria-labelledby="titulo-preguntas">
      <div>
        <h2 id="titulo-preguntas" className="leyenda"><span /> Preguntas frecuentes</h2>
        <FAQAccordion items={FAQ_HOME} />
      </div>
    </section>
  );
}
