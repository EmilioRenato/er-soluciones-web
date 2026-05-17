import { GraduationCap, MonitorCog, ReceiptText, ShieldCheck } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const profile = [
  { label: "Ingeniero en Sistemas", icon: GraduationCap },
  { label: "Desarrollo POS/ERP", icon: MonitorCog },
  { label: "Facturación electrónica Ecuador", icon: ReceiptText },
  { label: "Soluciones para negocios", icon: ShieldCheck },
];

export function AboutSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionBadge>Sobre mí</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Ingeniería, software y visión de negocio
          </h2>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <p className="text-lg leading-8 text-slate-300">
            Soy Ingeniero en Sistemas especializado en el desarrollo de
            soluciones informáticas para negocios. Mi enfoque está en crear
            sistemas sólidos, funcionales y adaptados a la realidad operativa de
            cada cliente.
          </p>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            No solo desarrollo software: analizo procesos, detecto problemas y
            construyo herramientas que ayudan a vender mejor, controlar mejor y
            decidir mejor.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {profile.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                >
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <span className="text-sm font-semibold text-slate-200">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
