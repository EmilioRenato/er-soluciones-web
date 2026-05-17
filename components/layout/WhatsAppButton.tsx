import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function WhatsAppButton() {
  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-2xl shadow-emerald-950/40 transition hover:-translate-y-1 hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </Link>
  );
}
