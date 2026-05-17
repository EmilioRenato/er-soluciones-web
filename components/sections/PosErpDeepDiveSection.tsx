import {
  BarChart3,
  Boxes,
  Building2,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  LockKeyhole,
  ReceiptText,
  RefreshCcw,
  Settings,
  ShieldCheck,
  ShoppingCart,
  UsersRound,
  Warehouse,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const blocks = [
  {
    title: "Ventas y facturación",
    description:
      "Registra ventas, emite comprobantes, controla clientes, descuentos, formas de pago y documentos comerciales.",
    icon: ShoppingCart,
    items: ["Facturación", "Clientes", "Notas de crédito", "Documentos electrónicos"],
  },
  {
    title: "Inventario y stock",
    description:
      "Controla productos, existencias, movimientos, entradas, salidas, compras y disponibilidad real.",
    icon: Boxes,
    items: ["Stock", "Kardex", "Control físico", "Movimientos"],
  },
  {
    title: "Caja y operación diaria",
    description:
      "Mejora el control del dinero, cierres, movimientos de caja, ventas diarias y responsabilidades internas.",
    icon: CreditCard,
    items: ["Apertura de caja", "Cierre de caja", "Movimientos", "Control diario"],
  },
  {
    title: "Compras y proveedores",
    description:
      "Administra compras, proveedores, pagos, documentos, costos y flujo de abastecimiento del negocio.",
    icon: Warehouse,
    items: ["Compras", "Proveedores", "Pagos", "Costos"],
  },
  {
    title: "Usuarios y permisos",
    description:
      "Define accesos por usuario para proteger módulos, acciones críticas, reportes y configuraciones sensibles.",
    icon: LockKeyhole,
    items: ["Permisos", "Roles", "Acciones críticas", "Seguridad"],
  },
  {
    title: "Reportes empresariales",
    description:
      "Obtén información clara sobre ventas, productos, caja, inventario, clientes y rendimiento del negocio.",
    icon: BarChart3,
    items: ["Ventas", "Inventario", "Caja", "Rendimiento"],
  },
];

const sriFeatures = [
  "Facturación electrónica Ecuador",
  "Notas de crédito",
  "Retenciones",
  "Control de secuenciales",
  "Estados de autorización",
  "Reprocesos y consultas",
];

const implementation = [
  {
    title: "Diagnóstico inicial",
    description:
      "Se revisa la operación del negocio, procesos actuales, usuarios, inventario y necesidades principales.",
  },
  {
    title: "Configuración del sistema",
    description:
      "Se ajustan módulos, parámetros, permisos, datos iniciales y reglas necesarias para operar correctamente.",
  },
  {
    title: "Instalación y pruebas",
    description:
      "Se instala el sistema, se prueban ventas, caja, inventario, facturación y flujos críticos.",
  },
  {
    title: "Capacitación",
    description:
      "Se capacita al personal para reducir errores y asegurar que el sistema se use bien desde el inicio.",
  },
  {
    title: "Soporte inicial",
    description:
      "Acompañamiento técnico en la puesta en marcha para corregir detalles y estabilizar la operación.",
  },
];

export function PosErpDeepDiveSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Alcance del sistema</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Una plataforma completa para controlar la operación del negocio
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            El sistema POS/ERP está pensado para negocios que necesitan más que
            registrar ventas: necesitan control de procesos, inventario, caja,
            usuarios, documentos y reportes.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blocks.map((block, index) => {
            const Icon = block.icon;

            return (
              <FadeIn key={block.title} delay={index * 0.04}>
                <article className="premium-card h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-cyan-300/30">
                  <div className="relative z-10">
                    <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-cyan-200">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-xl font-black text-white">{block.title}</h3>
                    <p className="mt-4 leading-7 text-slate-400">
                      {block.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {block.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeIn>
            <div className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-blue-950/70 via-slate-950 to-violet-950/50 p-8 shadow-2xl shadow-blue-950/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                <FileCheck2 className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Facturación electrónica SRI Ecuador
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                El sistema puede integrarse con procesos de facturación
                electrónica, notas de crédito, retenciones, control documental y
                seguimiento de estados para negocios que requieren operar de
                forma ordenada.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {sriFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                    <span className="text-sm font-semibold text-slate-200">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
              <SectionBadge>Implementación incluida</SectionBadge>

              <h3 className="mt-5 text-3xl font-black text-white">
                No solo se entrega software, se acompaña la puesta en marcha
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Una solución profesional necesita configuración, pruebas,
                capacitación y soporte. El objetivo es que el sistema funcione en
                la operación real del negocio, no que quede instalado y olvidado.
              </p>

              <div className="mt-8 space-y-4">
                {implementation.map((item, index) => (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-sm font-black text-cyan-200">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-black text-white">{item.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-20 grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Control operativo",
                description: "Procesos más ordenados y menos improvisación.",
                icon: ShieldCheck,
              },
              {
                title: "Escalable",
                description: "Preparado para crecer con nuevos módulos.",
                icon: Building2,
              },
              {
                title: "Configurable",
                description: "Ajustes según el flujo real del negocio.",
                icon: Settings,
              },
              {
                title: "Trazabilidad",
                description: "Registro y seguimiento de operaciones.",
                icon: RefreshCcw,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                  <Icon className="mb-5 h-7 w-7 text-cyan-300" />
                  <h3 className="font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
