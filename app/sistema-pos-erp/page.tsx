import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { DashboardMockup } from "@/components/ui/DashboardMockup";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { PosErpDeepDiveSection } from "@/components/sections/PosErpDeepDiveSection";
import { PosErpFaqSection } from "@/components/sections/PosErpFaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  "Hola, quiero información sobre el sistema POS/ERP profesional para mi negocio."
)}`;

export const metadata: Metadata = {
  title: "Sistema POS/ERP para negocios en Ecuador | ER Soluciones Informáticas",
  description:
    "Sistema POS/ERP profesional para ventas, inventario, caja, compras, clientes, proveedores, usuarios, reportes y facturación electrónica SRI Ecuador.",
  keywords: [
    "sistema POS Ecuador",
    "sistema ERP para negocios",
    "software de inventario Ecuador",
    "facturación electrónica SRI",
    "software para tiendas",
    "POS con inventario y facturación",
  ],
};

export default function SistemaPosErpPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#070A12] text-white">
      <Header />

      <section className="relative overflow-hidden px-6 pb-20 pt-36 lg:pb-28 lg:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_34%),radial-gradient(circle_at_top_right,rgba(124,58,237,0.24),transparent_30%),linear-gradient(180deg,#070A12_0%,#0E1320_100%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <FadeIn>
            <SectionBadge>Sistema POS/ERP profesional</SectionBadge>

            <h1 className="mt-7 max-w-5xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
              Control real para ventas, inventario, caja y facturación
              electrónica
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Una solución completa para negocios que necesitan administrar
              ventas, stock, compras, caja, clientes, proveedores, usuarios,
              reportes y documentos electrónicos desde una plataforma sólida.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={whatsappUrl}
                target="_blank"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-4 text-sm font-bold text-white shadow-2xl shadow-blue-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/20"
              >
                Solicitar cotización POS/ERP
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                href="/soluciones"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-700/80 bg-white/5 px-6 py-4 text-sm font-bold text-slate-100 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-300/10"
              >
                Ver otras soluciones
              </Link>
            </div>

            <div className="mt-10 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
              {[
                "Implementación profesional",
                "Facturación SRI Ecuador",
                "Sistema adaptable",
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

      <section className="px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            {
              title: "Control operativo",
              description:
                "Ventas, inventario, caja, compras y usuarios con mayor orden.",
              icon: ShieldCheck,
            },
            {
              title: "Documentos electrónicos",
              description:
                "Facturación electrónica, notas de crédito y retenciones según alcance.",
              icon: FileCheck2,
            },
            {
              title: "Decisiones con datos",
              description:
                "Reportes para entender ventas, productos, caja e inventario.",
              icon: TrendingUp,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <FadeIn key={item.title}>
                <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <Icon className="mb-5 h-7 w-7 text-cyan-300" />
                  <h2 className="text-xl font-black text-white">{item.title}</h2>
                  <p className="mt-3 leading-7 text-slate-400">
                    {item.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <PosErpDeepDiveSection />
      <PosErpFaqSection />
      <FinalCtaSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
