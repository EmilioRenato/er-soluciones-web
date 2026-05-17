import {
  AlertCircle,
  CheckCircle2,
  Crown,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const basicItems = [
  "Ideal para necesidades simples o procesos iniciales",
  "Implementación más rápida cuando el alcance es reducido",
  "Menor nivel de personalización",
  "Reportes y controles más básicos",
  "Adecuado para negocios que recién empiezan a ordenar su operación",
  "Puede requerir mejoras cuando el negocio crece",
];

const professionalItems = [
  "Solución adaptada a procesos reales del negocio",
  "Control de ventas, inventario, caja, compras y usuarios",
  "Reportes claros para tomar mejores decisiones",
  "Implementación, pruebas, capacitación y soporte",
  "Preparado para facturación electrónica en Ecuador",
  "Arquitectura pensada para crecer con el negocio",
];

export function ComparisonSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_34%)]" />

      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionBadge>Valor profesional</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Cada negocio necesita una solución del tamaño correcto
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Un sistema barato puede registrar ventas. Una solución profesional
            debe ayudarte a controlar operación, inventario, caja, usuarios,
            reportes y crecimiento.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <article className="h-full rounded-[2rem] border border-red-400/15 bg-red-950/[0.08] p-6 md:p-8">
              <div className="mb-8 flex items-start gap-4">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-300">
                  <AlertCircle className="h-7 w-7" />
                </div>

                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-200/80">
                    Solución básica o estándar
                  </p>
                  <h3 className="mt-2 text-2xl font-black text-white">
                    Útil para necesidades simples
                  </h3>
                  <p className="mt-3 leading-7 text-slate-400">
                    Pero si no se adapta al negocio, termina costando tiempo,
                    errores, reprocesos y decisiones con información incompleta.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {basicItems.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/50 p-4"
                  >
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                    <p className="text-sm leading-6 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </article>
          </FadeIn>

          <FadeIn delay={0.12}>
            <article className="relative h-full overflow-hidden rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-blue-950/60 via-slate-950 to-violet-950/50 p-6 shadow-2xl shadow-blue-950/30 md:p-8">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-8 flex items-start gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                    <Crown className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-200/80">
                      Solución profesional ER
                    </p>
                    <h3 className="mt-2 text-2xl font-black text-white">
                      Diseñada para operación avanzada
                    </h3>
                    <p className="mt-3 leading-7 text-slate-300">
                      Una solución empresarial no solo registra datos: ordena
                      procesos, reduce errores y entrega información útil para
                      dirigir el negocio.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {professionalItems.map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.05] p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                      <p className="text-sm leading-6 text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <ShieldCheck className="mb-3 h-5 w-5 text-cyan-300" />
                    <p className="text-sm font-bold text-white">Control</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Caja, usuarios e inventario
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <TrendingUp className="mb-3 h-5 w-5 text-cyan-300" />
                    <p className="text-sm font-bold text-white">Crecimiento</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Preparado para escalar
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <CheckCircle2 className="mb-3 h-5 w-5 text-cyan-300" />
                    <p className="text-sm font-bold text-white">Soporte</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Instalación y capacitación
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
