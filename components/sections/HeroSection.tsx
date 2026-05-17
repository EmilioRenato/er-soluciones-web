import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DashboardMockup } from "@/components/ui/DashboardMockup";
import { FadeIn } from "@/components/ui/FadeIn";
import { GradientButton } from "@/components/ui/GradientButton";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-6 pb-20 pt-36 lg:pb-28 lg:pt-40"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_34%),radial-gradient(circle_at_top_right,rgba(124,58,237,0.24),transparent_30%),linear-gradient(180deg,#070A12_0%,#0E1320_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        <FadeIn>
          <SectionBadge>{BRAND.name}</SectionBadge>

          <h1 className="mt-7 max-w-5xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
            Soluciones informáticas robustas para negocios que quieren{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-transparent">
              vender, controlar y crecer
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Desarrollo sistemas POS, inventario, facturación electrónica,
            reportes y herramientas empresariales a medida para optimizar la
            operación de tu negocio.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <GradientButton href={whatsappUrl} target="_blank">
              Solicitar una cotización
              <ArrowRight className="ml-2 h-4 w-4" />
            </GradientButton>
            <GradientButton href="#soluciones" variant="secondary">
              Ver soluciones
            </GradientButton>
          </div>

          <div className="mt-10 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
            {[
              "POS/ERP robusto",
              "Facturación SRI Ecuador",
              "Soporte e implementación",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <DashboardMockup />
        </FadeIn>
      </div>
    </section>
  );
}
