import { AlertTriangle } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const problems = [
  "Pérdida de control de inventario",
  "Ventas sin registro claro",
  "Errores en caja",
  "Falta de reportes",
  "Procesos manuales lentos",
  "Problemas con facturación",
  "Falta de permisos por usuario",
  "Dificultad para saber cuánto gana realmente el negocio",
  "Pérdida de tiempo operativo",
];

export function ProblemSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-3xl">
          <SectionBadge>Problema operativo</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Cuando un negocio crece, controlar todo manualmente se vuelve un
            problema
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            El desorden operativo no siempre se nota al inicio. Pero aparece en
            caja, inventario, reportes, permisos, compras y decisiones tomadas a
            ciegas.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <FadeIn key={problem} delay={index * 0.035}>
              <div className="premium-card group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[0.04]">
                <div className="relative z-10">
                  <AlertTriangle className="mb-4 h-6 w-6 text-violet-300" />
                  <p className="font-semibold text-slate-100">{problem}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
