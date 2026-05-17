"use client";

import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const mainLinks = [
  { label: "Inicio", href: "/" },
  { label: "Soluciones", href: "/#soluciones" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Sectores", href: "/#soluciones" },
  { label: "Contacto", href: "/contacto" },
];

const solutionLinks = [
  { label: "POS/ERP para comercios", href: "/sistema-pos-erp" },
  { label: "Restaurantes y cafeterías", href: "/sistema-restaurantes" },
  { label: "Gimnasios y membresías", href: "/sistema-gimnasios" },
  { label: "Citas y servicios", href: "/sistema-citas-servicios" },
  { label: "Inventario y bodegas", href: "/sistema-inventario" },
  { label: "Web y catálogos digitales", href: "/paginas-web-catalogos" },
  { label: "Sistemas a medida", href: "/sistemas-a-medida" },
  { label: "Automatización empresarial", href: "/automatizacion" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[10020] border-b border-white/10 bg-slate-950/95 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" onClick={closeMenu} className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-lg font-black text-white shadow-lg shadow-blue-950/40">
              ER
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-black leading-none text-white">
                ER Sistemas
              </p>
              <p className="mt-1 hidden text-xs text-slate-400 sm:block">
                Soluciones Informáticas
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {mainLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/[0.05] hover:text-cyan-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href={whatsappUrl}
            target="_blank"
            className="hidden rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 md:inline-flex"
          >
            Cotizar
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-100 shadow-lg shadow-cyan-950/30 lg:hidden"
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-20 z-[10010] overflow-y-auto bg-slate-950 px-4 pb-10 pt-4 lg:hidden">
          <div className="mx-auto max-w-xl">
            <div className="mb-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-base font-black text-white">{BRAND.name}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Sistemas, páginas web, automatización y soluciones informáticas para negocios.
              </p>
            </div>

            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-cyan-200">
              Menú principal
            </p>

            <div className="mb-6 grid gap-3">
              {mainLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm font-black text-slate-100"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-cyan-200">
              Soluciones
            </p>

            <div className="grid gap-3">
              {solutionLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm font-black text-slate-100"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href={whatsappUrl}
              target="_blank"
              onClick={closeMenu}
              className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-4 text-center text-sm font-black text-white shadow-lg shadow-blue-950/30"
            >
              <MessageCircle className="h-5 w-5" />
              Solicitar cotización por WhatsApp
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
