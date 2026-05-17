import { Database, LineChart, ShieldCheck, Zap } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const pillars = [
  {
    title: "Diagnóstico",
    description: "Primero entiendo cómo opera tu negocio antes de proponer software.",
    icon: LineChart,
  },
  {
    title: "Control",
    description: "Ventas, caja, inventario, usuarios y reportes bajo una misma lógica.",
    icon: ShieldCheck,
  },
  {
    title: "Automatización",
    description: "Menos procesos manuales, menos errores y más velocidad diaria.",
    icon: Zap,
  },
  {
    title: "Datos claros",
    description: "Información útil para decidir, no pantallas llenas de ruido.",
    icon: Database,
  },
];

export function SolutionSection() {
  return (
    <section id="soluciones" className="relative overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionBadge>Solución</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Construyo sistemas que se adaptan a tu operación, no al revés
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Cada negocio tiene procesos distintos. Por eso desarrollo soluciones
            informáticas pensadas para resolver problemas reales: vender más
            rápido, controlar mejor el inventario, reducir errores, automatizar
            tareas y obtener información clara para tomar mejores decisiones.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-blue-950/20"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-cyan-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
