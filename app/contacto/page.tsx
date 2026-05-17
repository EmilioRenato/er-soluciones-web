import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ContactForm } from "@/components/ui/ContactForm";
import { GeneralFaqSection } from "@/components/sections/GeneralFaqSection";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

export const metadata: Metadata = {
  title: "Contacto | ER Soluciones Informáticas",
  description:
    "Contacta con ER Soluciones Informáticas para cotizar sistemas POS/ERP, restaurantes, gimnasios, inventario, páginas web, catálogos digitales, automatización y sistemas a medida.",
  keywords: [
    "contacto soluciones informáticas Ecuador",
    "cotizar sistema POS",
    "cotizar página web Ecuador",
    "desarrollo de software Ecuador",
    "sistemas para negocios Ecuador",
  ],
};

export default function ContactoPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#070A12] text-white">
      <Header />

      <section className="relative overflow-hidden px-6 pb-12 pt-36 lg:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.24),transparent_34%),radial-gradient(circle_at_top_right,rgba(124,58,237,0.22),transparent_30%),linear-gradient(180deg,#070A12_0%,#0E1320_100%)]" />

        <div className="mx-auto max-w-7xl">
          <FadeIn className="max-w-4xl">
            <SectionBadge>Contacto</SectionBadge>

            <h1 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
              Solicita un diagnóstico para tu solución informática
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Cuéntame sobre tu negocio, tus procesos y el tipo de solución que
              necesitas. Puedo ayudarte con sistemas POS/ERP, restaurantes,
              gimnasios, inventario, páginas web, catálogos digitales,
              automatización y sistemas a medida.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <ContactForm />
          </FadeIn>
        </div>
      </section>

      <GeneralFaqSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
