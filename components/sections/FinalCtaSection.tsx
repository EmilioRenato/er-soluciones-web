import { Mail, MessageCircle, SearchCheck } from "lucide-react";
import Link from "next/link";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function FinalCtaSection() {
  return (
    <section id="contacto" className="px-6 py-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.24),transparent_32%),#0B1020] p-8 text-center shadow-2xl shadow-blue-950/30 md:p-14">
        <h2 className="mx-auto max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl">
          ¿Listo para digitalizar y controlar mejor tu negocio?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Hablemos de tu negocio, tus procesos y la solución que necesitas.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href={whatsappUrl}
            target="_blank"
            className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 text-sm font-black text-slate-950 transition hover:-translate-y-0.5"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Contactar por WhatsApp
          </Link>

          <Link
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/15"
          >
            <Mail className="mr-2 h-5 w-5" />
            Enviar correo
          </Link>

          <Link
            href={whatsappUrl}
            target="_blank"
            className="inline-flex items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 px-6 py-4 text-sm font-black text-cyan-100 transition hover:-translate-y-0.5"
          >
            <SearchCheck className="mr-2 h-5 w-5" />
            Solicitar diagnóstico
          </Link>
        </div>
      </div>
    </section>
  );
}
