import {
  Building2,
  Boxes,
  BriefcaseBusiness,
  Landmark,
  ReceiptText,
  ShoppingBag,
  Store,
  Warehouse,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const businessTypes = [
  {
    title: "Tiendas y locales comerciales",
    description:
      "Negocios con ventas diarias, caja, clientes, productos y necesidad de reportes claros.",
    icon: Store,
  },
  {
    title: "Negocios con inventario",
    description:
      "Empresas que necesitan controlar stock, movimientos, compras, pérdidas y disponibilidad.",
    icon: Boxes,
  },
  {
    title: "Pymes en crecimiento",
    description:
      "Negocios que ya no pueden depender solo de Excel, cuadernos o procesos manuales.",
    icon: Building2,
  },
  {
    title: "Comercios con facturación",
    description:
      "Locales que requieren facturación electrónica, notas de crédito, retenciones y control documental.",
    icon: ReceiptText,
  },
  {
    title: "Distribuidoras o bodegas",
    description:
      "Operaciones con compras, proveedores, productos, cantidades y control físico de inventario.",
    icon: Warehouse,
  },
  {
    title: "Empresas de servicios",
    description:
      "Negocios que necesitan gestionar clientes, procesos, reportes, cobros y usuarios internos.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Negocios multiusuario",
    description:
      "Empresas donde cada usuario debe tener permisos, accesos y responsabilidades diferenciadas.",
    icon: Landmark,
  },
  {
    title: "Emprendimientos formales",
    description:
      "Negocios que quieren pasar de vender informalmente a operar con estructura, datos y control.",
    icon: ShoppingBag,
  },
];

export function IdealForSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_36%)]" />

      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionBadge>Ideal para</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Soluciones para negocios que necesitan orden, control y crecimiento
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Si tu negocio vende, compra, maneja inventario, factura, controla
            caja o necesita reportes, un sistema bien diseñado deja de ser un
            gasto y se convierte en infraestructura.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {businessTypes.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn key={item.title} delay={index * 0.035}>
                <article className="premium-card h-full rounded-3xl border border-white/10 bg-slate-950/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30">
                  <div className="relative z-10">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-cyan-200">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-lg font-black text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
