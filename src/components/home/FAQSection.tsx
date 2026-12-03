import FAQAccordion from "@/components/ui/FAQAccordion";
import { FAQ_HOME } from "@/lib/faq-home";


export default function FAQSection() {
  return (
    <section id="preguntas" className="bg-card py-20 lg:py-32 border-y border-muted">
      <div className="container-content max-w-2xl">
        <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-foreground mb-12 text-center">
          Preguntas frecuentes
        </h2>
        <FAQAccordion items={FAQ_HOME} />
      </div>
    </section>
  );
}
