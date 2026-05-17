import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  CreditCard,
  FileText,
  Utensils,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { RestaurantSystemSection } from "@/components/sections/RestaurantSystemSection";
import { FadeIn } from "@/components/ui/FadeIn";
import { RestaurantMockup } from "@/components/ui/RestaurantMockup";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BRAND } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  "Hola, quiero información sobre un sistema para restaurante, cafetería o negocio de comida."
)}`;

export const metadata: Metadata = {
  title: "Sistema para restaurantes, cafeterías y bares | ER Soluciones Informáticas",
  description:
    "Sistema para restaurantes, cafeterías y bares: mesas, pedidos, comandas, cocina, caja, menú digital, delivery, reservas, inventario y reportes.",
  keywords: [
    "sistema para restaurantes",
    "software para restaurantes Ecuador",
    "sistema para cafeterías",
    "sistema de comandas",
    "sistema de mesas y pedidos",
    "menú digital Ecuador",
    "software para bares",
    "sistema para pizzerías",
  ],
};

export default function SistemaRestaurantesPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#070A12] text-white">
      <Header />

      <section className="relative overflow-hidden px-6 pb-20 pt-36 lg:pb-28 lg:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.24),transparent_34%),radial-gradient(circle_at_top_right,rgba(124,58,237,0.22),transparent_30%),linear-gradient(180deg,#070A12_0%,#0E1320_100%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <FadeIn>
            <SectionBadge>Sistema para restaurantes</SectionBadge>

            <h1 className="mt-7 max-w-5xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
              Controla mesas, pedidos, cocina, caja e inventario con una
              solución moderna
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Desarrollo sistemas para restaurantes, cafeterías, bares,
              pizzerías, panaderías y negocios de comida que necesitan atender
              más rápido, reducir errores y controlar mejor su operación diaria.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={whatsappUrl}
                target="_blank"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-4 text-sm font-bold text-white shadow-2xl shadow-blue-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/20"
              >
                Solicitar cotización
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
                "Mesas y pedidos",
                "Comandas y cocina",
                "Caja e inventario",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <RestaurantMockup />
          </FadeIn>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Atención más rápida",
              description: "Pedidos más claros entre meseros, cocina y caja.",
              icon: Utensils,
            },
            {
              title: "Comandas ordenadas",
              description: "Menos errores y mejor flujo hacia cocina o barra.",
              icon: ChefHat,
            },
            {
              title: "Caja controlada",
              description: "Cierres, cobros, descuentos y ventas por turno.",
              icon: CreditCard,
            },
            {
              title: "Reportes del local",
              description: "Platos más vendidos, ventas, turnos e insumos.",
              icon: FileText,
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

      <RestaurantSystemSection />
      <FinalCtaSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
