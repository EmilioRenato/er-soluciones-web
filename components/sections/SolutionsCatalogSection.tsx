import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import Link from "next/link";
import { mainSolutionLines } from "@/data/solutionLines";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BRAND, WHATSAPP_MESSAGE } from "@/lib/constants";

const whatsappUrl = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function SolutionsCatalogSection() {
  return (
    <section id="soluciones" className="relative scroll-mt-24 overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.12),transparent_34%)]" />

      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionBadge>Soluciones por negocio</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Sistemas y herramientas digitales para distintos tipos de negocios
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            No todos los negocios necesitan lo mismo. Por eso desarrollo
            soluciones informáticas según el tipo de operación: comercios,
            restaurantes, gimnasios, servicios, inventario, páginas web,
            automatización y sistemas a medida.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {mainSolutionLines.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <FadeIn key={solution.title} delay={index * 0.035}>
                <Link
                  href={solution.href}
                  className={[
                    "premium-card group block h-full rounded-3xl border p-6 transition duration-300 hover:-translate-y-1",
                    solution.featured
                      ? "border-cyan-300/30 bg-gradient-to-br from-blue-950/70 via-slate-950 to-violet-950/60 shadow-2xl shadow-blue-950/25"
                      : "border-white/10 bg-white/[0.03] hover:border-cyan-300/30",
                  ].join(" ")}
                >
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div
                        className={[
                          "flex h-13 w-13 items-center justify-center rounded-2xl",
                          solution.featured
                            ? "bg-cyan-300/10 text-cyan-200"
                            : "bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-cyan-200",
                        ].join(" ")}
                      >
                        <Icon className="h-7 w-7" />
                      </div>

                      <span
                        className={[
                          "rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]",
                          solution.featured
                            ? "border-cyan-300/30 bg-cyan-300/10 text-cyan-100"
                            : "border-white/10 bg-white/[0.04] text-slate-400",
                        ].join(" ")}
                      >
                        {solution.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white">
                      {solution.title}
                    </h3>

                    <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                      {solution.description}
                    </p>

                    <div className="mt-6 flex items-center text-sm font-black text-cyan-200">
                      Ver solución
                      <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 md:flex-row md:p-8">
            <div>
              <div className="mb-3 flex items-center gap-2 text-cyan-200">
                <FileCheck2 className="h-5 w-5" />
                <p className="text-sm font-bold uppercase tracking-[0.22em]">
                  Diagnóstico antes de cotizar
                </p>
              </div>

              <h3 className="text-2xl font-black text-white">
                Primero se entiende el negocio, luego se define la solución.
              </h3>

              <p className="mt-3 max-w-3xl leading-7 text-slate-400">
                Se analiza el tipo de negocio, procesos, usuarios, inventario,
                facturación, clientes, operación diaria y nivel de
                personalización necesario.
              </p>
            </div>

            <Link
              href={whatsappUrl}
              target="_blank"
              className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-sm font-black text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5"
            >
              Solicitar diagnóstico
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-8 rounded-[2rem] border border-cyan-300/15 bg-cyan-300/[0.04] p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <CheckCircle2 className="h-7 w-7 shrink-0 text-cyan-300" />
              <p className="leading-7 text-slate-300">
                El POS/ERP sigue siendo una de las soluciones principales, pero
                ER Soluciones Informáticas también puede crear herramientas para
                restaurantes, gimnasios, centros de servicios, catálogos
                digitales, automatización, reportes y sistemas personalizados.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
