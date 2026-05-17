import { HelpCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const faqs = [
  {
    question: "¿El sistema incluye facturación electrónica?",
    answer:
      "Puede incluir integración con facturación electrónica para Ecuador, además de notas de crédito, retenciones y control documental según el alcance contratado.",
  },
  {
    question: "¿Puedo controlar permisos por usuario?",
    answer:
      "Sí. El sistema puede manejar permisos por usuario o rol para proteger módulos, acciones sensibles, reportes y configuraciones.",
  },
  {
    question: "¿Sirve para negocios con inventario?",
    answer:
      "Sí. Está pensado para negocios con productos, stock, compras, ventas, movimientos, kardex y necesidad de control físico.",
  },
  {
    question: "¿El precio es fijo?",
    answer:
      "No necesariamente. La inversión depende de módulos, cantidad de usuarios, personalización, implementación, facturación electrónica y soporte requerido.",
  },
  {
    question: "¿Incluye instalación y capacitación?",
    answer:
      "Sí, la propuesta puede incluir instalación, configuración, pruebas, capacitación y soporte inicial para la puesta en marcha.",
  },
  {
    question: "¿Puedo solicitar módulos personalizados?",
    answer:
      "Sí. Se pueden desarrollar módulos específicos según los procesos y necesidades reales del negocio.",
  },
];

export function PosErpFaqSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <FadeIn className="text-center">
          <SectionBadge>Preguntas frecuentes</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Dudas comunes antes de implementar un POS/ERP
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Antes de cotizar, es normal aclarar alcance, módulos, soporte,
            facturación electrónica e implementación.
          </p>
        </FadeIn>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <FadeIn key={faq.question} delay={index * 0.035}>
              <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex gap-4">
                  <HelpCircle className="mt-1 h-6 w-6 shrink-0 text-cyan-300" />
                  <div>
                    <h3 className="text-lg font-black text-white">{faq.question}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{faq.answer}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
