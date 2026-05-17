import {
  BadgeCheck,
  Building2,
  FileCheck2,
  Headset,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const trustItems = [
  {
    title: "Software robusto",
    description: "Pensado para negocios que necesitan estabilidad, control y operación diaria.",
    icon: ShieldCheck,
  },
  {
    title: "Implementación profesional",
    description: "Instalación, configuración, pruebas y acompañamiento en la puesta en marcha.",
    icon: BadgeCheck,
  },
  {
    title: "Facturación electrónica",
    description: "Soluciones preparadas para procesos comerciales y tributarios en Ecuador.",
    icon: FileCheck2,
  },
  {
    title: "Adaptado al negocio",
    description: "Módulos y flujos diseñados según la forma real de trabajar de cada cliente.",
    icon: Layers3,
  },
  {
    title: "Enfoque empresarial",
    description: "No solo pantallas bonitas: procesos, permisos, reportes y trazabilidad.",
    icon: Building2,
  },
  {
    title: "Soporte y capacitación",
    description: "Acompañamiento técnico para que el sistema se use correctamente.",
    icon: Headset,
  },
];

export function TrustSection() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-blue-950/20 backdrop-blur-xl md:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trustItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-3xl border border-white/10 bg-slate-950/60 p-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-cyan-200">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="font-black text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
