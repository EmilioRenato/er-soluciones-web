import { ArrowRight } from "lucide-react";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function InvestmentSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-blue-950/70 via-slate-950 to-violet-950/50 p-8 shadow-2xl shadow-blue-950/30 md:p-12">
        <SectionBadge>Inversión profesional</SectionBadge>

        <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
          Soluciones según el tamaño, etapa y necesidad de tu negocio
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          Cada negocio tiene una realidad distinta. Por eso, las soluciones se
          cotizan según el tipo de sistema, módulos requeridos, cantidad de
          usuarios, nivel de personalización, implementación, capacitación y
          soporte necesario.
        </p>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="font-black text-white">Soluciones iniciales</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Catálogos, páginas web, herramientas simples o presencia digital.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="font-black text-white">Sistemas configurables</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Inventario, agenda, membresías, pedidos, reportes o módulos base.
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
            <p className="font-black text-cyan-100">Soluciones robustas</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              POS/ERP, facturación electrónica, permisos, reportes y sistemas a
              medida.
            </p>
          </div>
        </div>

        <p className="mt-7 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-5 font-semibold leading-7 text-cyan-100">
          Los proyectos profesionales se definen después de un diagnóstico. La
          idea no es venderte lo más costoso, sino construir la solución correcta
          para tu operación.
        </p>

        <div className="mt-8">
          <GradientButton href={whatsappUrl} target="_blank">
            Solicitar diagnóstico personalizado
            <ArrowRight className="ml-2 h-4 w-4" />
          </GradientButton>
        </div>
      </div>
    </section>
  );
}
