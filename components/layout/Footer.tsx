import Link from "next/link";
import { BRAND } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-lg font-black text-white">
              ER
            </div>

            <div>
              <p className="font-black text-white">{BRAND.name}</p>
              <p className="text-sm text-slate-400">{BRAND.tagline}</p>
            </div>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-400">
            Desarrollo de sistemas POS/ERP, soluciones para restaurantes,
            gimnasios, inventario, páginas web, catálogos digitales,
            automatización y software a medida para negocios en Ecuador.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-slate-300">
            Soluciones
          </h3>
          <div className="space-y-3 text-sm text-slate-400">
            <p>POS/ERP para comercios</p>
            <p>Restaurantes y cafeterías</p>
            <p>Gimnasios y membresías</p>
            <p>Web y catálogos digitales</p>
            <p>Sistemas a medida</p>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-slate-300">
            Contacto
          </h3>
          <div className="space-y-3 text-sm text-slate-400">
            <p>{BRAND.email}</p>
            <p>{BRAND.whatsapp}</p>
            <p>{BRAND.country}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <p>© 2026 {BRAND.name}. Todos los derechos reservados.</p>
        <Link href="/#inicio" className="transition hover:text-cyan-200">
          Volver arriba
        </Link>
      </div>
    </footer>
  );
}
