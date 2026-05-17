import {
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  History,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Agenda de citas",
    description:
      "Organiza reservas, horarios, disponibilidad, duración de servicios, cancelaciones y atención diaria.",
    icon: CalendarCheck,
    items: ["Agenda", "Horarios", "Reservas", "Disponibilidad"],
  },
  {
    title: "Clientes e historial",
    description:
      "Registra clientes, preferencias, visitas, servicios realizados, observaciones y seguimiento.",
    icon: UsersRound,
    items: ["Clientes", "Historial", "Preferencias", "Seguimiento"],
  },
  {
    title: "Servicios y precios",
    description:
      "Administra servicios, duración, precios, paquetes, promociones y categorías de atención.",
    icon: Scissors,
    items: ["Servicios", "Precios", "Paquetes", "Promos"],
  },
  {
    title: "Profesionales y comisiones",
    description:
      "Controla profesionales, turnos, agenda individual, servicios realizados y comisiones.",
    icon: UserRoundCheck,
    items: ["Profesionales", "Turnos", "Comisiones", "Rendimiento"],
  },
  {
    title: "Pagos y caja",
    description:
      "Registra pagos, abonos, métodos de pago, ventas por servicio, cierres y movimientos.",
    icon: CreditCard,
    items: ["Pagos", "Abonos", "Caja", "Cierres"],
  },
  {
    title: "Recordatorios y reportes",
    description:
      "Mejora la asistencia con recordatorios y revisa reportes de clientes, ingresos, servicios y horarios.",
    icon: BarChart3,
    items: ["Recordatorios", "Reportes", "Ingresos", "Asistencia"],
  },
];

const businessTypes = [
  "Barberías",
  "Peluquerías",
  "Centros estéticos",
  "Spa",
  "Consultorios",
  "Academias",
  "Profesionales independientes",
  "Talleres con agenda",
];

const benefits = [
  "Menos citas olvidadas",
  "Mejor organización de horarios",
  "Control de clientes e historial",
  "Comisiones más claras",
  "Pagos y caja más ordenados",
  "Mejor atención al cliente",
  "Reportes por servicio o profesional",
  "Agenda visible y fácil de administrar",
];

const implementationSteps = [
  {
    title: "Diagnóstico del servicio",
    description:
      "Se revisa cómo reservas citas, qué servicios ofreces, cuántos profesionales trabajan y cómo cobras.",
  },
  {
    title: "Diseño de agenda",
    description:
      "Se define duración de servicios, horarios, disponibilidad, profesionales, clientes y flujo de atención.",
  },
  {
    title: "Configuración inicial",
    description:
      "Se configuran servicios, precios, profesionales, permisos, clientes base y reglas de operación.",
  },
  {
    title: "Pruebas de flujo",
    description:
      "Se prueban reservas, pagos, cambios de horario, historial, comisiones y reportes principales.",
  },
  {
    title: "Capacitación y soporte",
    description:
      "Se capacita al personal para usar agenda, clientes, pagos y reportes sin complicaciones.",
  },
];

export function AppointmentsSystemSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Servicios, citas y agenda</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Ordena citas, clientes, servicios, pagos y profesionales en una sola plataforma
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Una solución para negocios que trabajan con agenda, atención por
            horario, clientes recurrentes, servicios personalizados y control de
            pagos.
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
                <Sparkles className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios que venden tiempo, atención y experiencia
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Esta solución se puede adaptar a negocios con atención por cita,
                servicios por profesional, clientes recurrentes, paquetes,
                comisiones y seguimiento.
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
                Menos desorden en la agenda, más control sobre la atención
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Cuando las citas se manejan en mensajes, cuadernos o memoria, el
                negocio empieza a perder tiempo, clientes y control. Una agenda
                digital ordena el día como reloj con traje.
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
                Se adapta a tu forma de atender, reservar y cobrar
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                No todos los negocios de servicios trabajan igual. Primero se
                entiende tu flujo, luego se define la solución correcta.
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
                title: "Historial del cliente",
                description: "Servicios, visitas, preferencias y observaciones.",
                icon: History,
              },
              {
                title: "Recordatorios",
                description: "Base para avisos de citas y seguimiento.",
                icon: MessageCircle,
              },
              {
                title: "Pagos y paquetes",
                description: "Control de abonos, servicios y paquetes vendidos.",
                icon: WalletCards,
              },
              {
                title: "Acceso seguro",
                description: "Permisos para administración y profesionales.",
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
