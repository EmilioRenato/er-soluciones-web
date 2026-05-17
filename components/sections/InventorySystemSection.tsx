import {
  AlertTriangle,
  ArrowDownUp,
  BarChart3,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Layers3,
  MapPinned,
  PackageCheck,
  SearchCheck,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Warehouse,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Productos y categorías",
    description:
      "Registra productos, códigos, descripciones, unidades, categorías, marcas, costos y datos clave.",
    icon: Tags,
    items: ["Productos", "Códigos", "Categorías", "Costos"],
  },
  {
    title: "Entradas y salidas",
    description:
      "Controla movimientos de inventario por compras, ajustes, consumo interno, transferencias o salidas manuales.",
    icon: ArrowDownUp,
    items: ["Entradas", "Salidas", "Ajustes", "Transferencias"],
  },
  {
    title: "Stock y alertas",
    description:
      "Consulta existencias, stock mínimo, productos críticos, disponibilidad y alertas para reposición.",
    icon: AlertTriangle,
    items: ["Stock", "Mínimos", "Alertas", "Reposición"],
  },
  {
    title: "Kardex y trazabilidad",
    description:
      "Revisa el historial de movimientos de cada producto para saber qué entró, qué salió y cuándo ocurrió.",
    icon: SearchCheck,
    items: ["Kardex", "Historial", "Trazabilidad", "Movimientos"],
  },
  {
    title: "Bodegas y ubicaciones",
    description:
      "Organiza productos por bodega, sucursal, área, percha, ubicación interna o almacén.",
    icon: Warehouse,
    items: ["Bodegas", "Sucursales", "Ubicaciones", "Áreas"],
  },
  {
    title: "Conteos físicos",
    description:
      "Realiza conteos, compara stock físico contra sistema, detecta diferencias y genera reportes.",
    icon: ClipboardCheck,
    items: ["Conteos", "Diferencias", "Ajustes", "Reportes"],
  },
];

const businessTypes = [
  "Bodegas",
  "Distribuidoras",
  "Ferreterías",
  "Repuestos",
  "Almacenes",
  "Empresas con stock interno",
  "Negocios sin POS completo",
  "Sucursales con inventario",
];

const benefits = [
  "Saber qué productos tienes realmente",
  "Reducir pérdidas por desorden",
  "Detectar stock bajo a tiempo",
  "Controlar entradas y salidas",
  "Mejorar compras y reposición",
  "Ver historial por producto",
  "Controlar bodegas o ubicaciones",
  "Tomar decisiones con reportes claros",
];

const implementationSteps = [
  {
    title: "Diagnóstico del inventario",
    description:
      "Se revisa cómo manejas productos, compras, salidas, bodegas, conteos, stock mínimo y reportes.",
  },
  {
    title: "Definición de estructura",
    description:
      "Se define si necesitas categorías, ubicaciones, bodegas, kardex, alertas, permisos o reportes específicos.",
  },
  {
    title: "Carga inicial",
    description:
      "Se prepara la base de productos, unidades, categorías, existencias iniciales y datos principales.",
  },
  {
    title: "Pruebas de movimientos",
    description:
      "Se prueban entradas, salidas, ajustes, conteos físicos, kardex y reportes de inventario.",
  },
  {
    title: "Capacitación y soporte",
    description:
      "Se capacita al personal para registrar movimientos correctamente y mantener el stock confiable.",
  },
];

export function InventorySystemSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Inventario y bodegas</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Controla productos, stock, movimientos, bodegas y conteos físicos
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Una solución para negocios que necesitan saber qué tienen, dónde está,
            cuánto se mueve, cuándo reponer y cómo reducir pérdidas por desorden
            de inventario.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <FadeIn key={module.title} delay={index * 0.04}>
                <article className="premium-card h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-cyan-300/30">
                  <div className="relative z-10">
                    <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-cyan-200">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-xl font-black text-white">{module.title}</h3>
                    <p className="mt-4 leading-7 text-slate-400">
                      {module.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {module.items.map((item) => (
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
                <Boxes className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios donde el inventario es dinero quieto
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Si no sabes exactamente qué tienes, qué falta o qué se mueve,
                puedes estar perdiendo dinero sin verlo. Un inventario ordenado
                convierte el stock en información útil.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {businessTypes.map((type) => (
                  <div key={type} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                    <span className="text-sm font-semibold text-slate-200">
                      {type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
              <SectionBadge>Beneficios</SectionBadge>

              <h3 className="mt-5 text-3xl font-black text-white">
                Menos pérdidas, más claridad y mejor reposición
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Un inventario desordenado no hace ruido, pero devora dinero en
                silencio. La solución correcta ayuda a controlar movimientos,
                detectar diferencias y comprar con más precisión.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                    <span className="text-sm font-semibold text-slate-200">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-20 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge>Implementación</SectionBadge>
              <h3 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
                Se adapta a la forma en que tu negocio mueve productos
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                No todas las bodegas funcionan igual. Primero se entiende cómo
                entran, salen, se cuentan y se reportan los productos.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-5">
              {implementationSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-3xl border border-white/10 bg-slate-950/70 p-6"
                >
                  <p className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-4xl font-black text-transparent">
                    {index + 1}
                  </p>
                  <h4 className="mt-5 font-black text-white">{step.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mt-20 grid gap-5 rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Stock mínimo",
                description: "Alertas para evitar quedarte sin productos clave.",
                icon: AlertTriangle,
              },
              {
                title: "Ubicaciones",
                description: "Control por bodega, sucursal, percha o área.",
                icon: MapPinned,
              },
              {
                title: "Compras",
                description: "Base para reposición y relación con proveedores.",
                icon: ShoppingCart,
              },
              {
                title: "Permisos",
                description: "Control de quién registra, ajusta o consulta stock.",
                icon: ShieldCheck,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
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
