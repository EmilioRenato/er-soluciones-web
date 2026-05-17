import { processSteps } from "@/data/process";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function ProcessSection() {
  return (
    <section id="proceso" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionBadge>Proceso</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Cómo trabajo cada proyecto
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Un sistema serio no nace de improvisar pantallas. Primero se entiende
            el negocio, luego se construye la solución.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 0.05}>
              <article className="premium-card h-full rounded-3xl border border-white/10 bg-slate-950/70 p-6">
                <div className="relative z-10">
                  <p className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-4xl font-black text-transparent">
                    {step.number}
                  </p>
                  <h3 className="mt-5 text-lg font-black text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
