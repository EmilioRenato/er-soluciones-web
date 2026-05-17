import { Check } from "lucide-react";
import { benefits } from "@/data/benefits";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function BenefitsSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>Beneficios</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Más control, menos errores, mejores decisiones
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            El valor no está solo en tener software. Está en que el negocio sepa
            qué pasa, dónde pierde, cuánto vende y cómo puede crecer.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <Check className="h-5 w-5" />
              </div>
              <p className="font-semibold text-slate-200">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
