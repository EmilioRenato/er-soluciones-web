import { HelpCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const faqs = [
  {
    question: "¿Solo desarrollas sistemas POS?",
    answer:
      "No. También desarrollo sistemas para restaurantes, gimnasios, citas y servicios, inventario, páginas web, catálogos digitales, automatización empresarial y sistemas a medida.",
  },
  {
    question: "¿También haces páginas web y catálogos digitales?",
    answer:
      "Sí. Puedo desarrollar páginas web empresariales, landing pages, catálogos digitales, menús digitales y sitios orientados a generar confianza y contacto por WhatsApp.",
  },
  {
    question: "¿Puedo pedir un sistema personalizado?",
    answer:
      "Sí. Si tu negocio tiene procesos propios, reglas internas o necesidades específicas, se puede analizar el flujo de trabajo y desarrollar una solución a medida.",
  },
  {
    question: "¿Cómo se cotiza un proyecto?",
    answer:
      "La cotización depende del tipo de solución, módulos necesarios, cantidad de usuarios, nivel de personalización, implementación, capacitación y soporte requerido.",
  },
  {
    question: "¿Incluye instalación y capacitación?",
    answer:
      "Sí, según el alcance contratado. Las soluciones pueden incluir instalación, configuración, pruebas, capacitación y acompañamiento inicial.",
  },
  {
    question: "¿Trabajas en todo Ecuador?",
    answer:
      "Sí. Se puede trabajar con negocios de Ecuador mediante atención remota, instalación guiada, soporte técnico y coordinación según el tipo de proyecto.",
  },
  {
    question: "¿Cuánto tarda un desarrollo?",
    answer:
      "Depende del alcance. Una página web o catálogo puede ser más rápido; un sistema robusto o personalizado requiere diagnóstico, desarrollo, pruebas e implementación.",
  },
  {
    question: "¿Puedo empezar con algo pequeño y crecer después?",
    answer:
      "Sí. Muchos negocios pueden iniciar con una solución más simple y luego agregar módulos, reportes, automatizaciones o funcionalidades avanzadas.",
  },
  {
    question: "¿Puedo pedir soporte después de la entrega?",
    answer:
      "Sí. Se puede acordar soporte, mantenimiento, mejoras, actualizaciones y acompañamiento según las necesidades del negocio.",
  },
];

export function GeneralFaqSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <FadeIn className="text-center">
          <SectionBadge>Preguntas frecuentes</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Dudas comunes antes de solicitar una solución informática
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Antes de cotizar, es normal aclarar alcance, tiempos, soporte,
            personalización y tipo de solución. Aquí están las respuestas más
            importantes.
          </p>
        </FadeIn>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <FadeIn key={faq.question} delay={index * 0.025}>
              <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-300/25 hover:bg-white/[0.05]">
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
