import {
  BarChart3,
  BellRing,
  Boxes,
  CalendarCheck,
  CheckCircle2,
  ChefHat,
  Clock,
  CreditCard,
  LayoutDashboard,
  ReceiptText,
  ShoppingBag,
  TabletSmartphone,
  Truck,
  Utensils,
  UsersRound,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Mesas y pedidos",
    description:
      "Control de mesas, pedidos abiertos, consumo por mesa, cambios, unión de cuentas y atención más ordenada.",
    icon: Utensils,
    items: ["Mesas", "Pedidos", "Cuentas", "Consumo"],
  },
  {
    title: "Comandas y cocina",
    description:
      "Envío de pedidos a cocina o barra para reducir errores, tiempos muertos y confusiones entre meseros.",
    icon: ChefHat,
    items: ["Comandas", "Cocina", "Barra", "Estados"],
  },
  {
    title: "Caja y cobros",
    description:
      "Control de cobros, formas de pago, cierres de caja, descuentos, propinas y ventas por turno.",
    icon: CreditCard,
    items: ["Caja", "Cobros", "Turnos", "Cierres"],
  },
  {
    title: "Menú digital",
    description:
      "Presenta platos, bebidas, categorías, precios, imágenes y promociones con acceso rápido desde celular.",
    icon: TabletSmartphone,
    items: ["Menú", "QR", "Categorías", "Promos"],
  },
  {
    title: "Delivery y reservas",
    description:
      "Gestiona pedidos para llevar, entregas, reservas, clientes frecuentes y seguimiento de atención.",
    icon: Truck,
    items: ["Delivery", "Reservas", "Clientes", "Estados"],
  },
  {
    title: "Inventario de insumos",
    description:
      "Control de ingredientes, productos, compras, costos, disponibilidad y consumo aproximado por venta.",
    icon: Boxes,
    items: ["Insumos", "Compras", "Costos", "Stock"],
  },
];

const businessTypes = [
  "Restaurantes",
  "Cafeterías",
  "Bares",
  "Pizzerías",
  "Panaderías",
  "Food trucks",
  "Heladerías",
  "Comedores",
];

const benefits = [
  "Menos errores en pedidos",
  "Mejor comunicación entre salón, cocina y caja",
  "Control de mesas y cuentas abiertas",
  "Cierres de caja más ordenados",
  "Reportes de platos más vendidos",
  "Mejor control de meseros y turnos",
  "Inventario de insumos más claro",
  "Atención más rápida al cliente",
];

const implementationSteps = [
  {
    title: "Diagnóstico del local",
    description:
      "Se revisa cómo atiendes, cómo cobras, cuántos usuarios trabajan, cómo manejas cocina, mesas e inventario.",
  },
  {
    title: "Diseño de flujo operativo",
    description:
      "Se define si necesitas mesas, comandas, menú digital, delivery, reservas, inventario o facturación.",
  },
  {
    title: "Configuración e instalación",
    description:
      "Se configuran productos, categorías, usuarios, permisos, caja, impresoras o pantallas según el alcance.",
  },
  {
    title: "Pruebas en operación real",
    description:
      "Se validan pedidos, cobros, comandas, caja, reportes y flujo entre meseros, cocina y administración.",
  },
  {
    title: "Capacitación y soporte",
    description:
      "Se capacita al personal para reducir errores y asegurar que el sistema se use correctamente.",
  },
];

export function RestaurantSystemSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Sistema para restaurantes</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Controla pedidos, mesas, cocina, caja e inventario desde una sola solución
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Una solución pensada para negocios gastronómicos que necesitan
            atender más rápido, reducir errores, controlar caja y tener claridad
            sobre ventas, platos, turnos e insumos.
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
                <LayoutDashboard className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios de comida con operación diaria
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                El sistema puede ajustarse según el tipo de local: atención en
                mesas, comida rápida, pedidos para llevar, reservas, barra,
                cocina, inventario o facturación.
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
                Más velocidad, menos confusión y mejor control del local
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                En un restaurante, cada error cuesta tiempo, dinero y experiencia
                del cliente. La solución correcta ordena el flujo entre atención,
                cocina y caja.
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
                Se adapta al flujo real de atención de tu negocio
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                No es lo mismo una cafetería pequeña que un restaurante con
                varias mesas, cocina, barra y delivery. Primero se entiende el
                flujo, luego se define la solución.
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
                title: "Pedidos rápidos",
                description: "Menos esperas y mejor flujo de atención.",
                icon: Clock,
              },
              {
                title: "Comandas claras",
                description: "Cocina y barra reciben mejor la información.",
                icon: BellRing,
              },
              {
                title: "Reportes útiles",
                description: "Platos, ventas, caja y rendimiento del negocio.",
                icon: BarChart3,
              },
              {
                title: "Clientes recurrentes",
                description: "Registro de clientes, reservas y consumo.",
                icon: UsersRound,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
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
