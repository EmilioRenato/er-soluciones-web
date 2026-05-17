import {
  AlertTriangle,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Dumbbell,
  IdCard,
  QrCode,
  ShieldCheck,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Socios y perfiles",
    description:
      "Registro de socios, datos personales, historial, estado de membresía, observaciones y seguimiento.",
    icon: UsersRound,
    items: ["Socios", "Historial", "Estados", "Datos"],
  },
  {
    title: "Planes y membresías",
    description:
      "Control de planes mensuales, trimestrales, anuales, promociones, renovaciones y vencimientos.",
    icon: WalletCards,
    items: ["Planes", "Renovaciones", "Promociones", "Vencimientos"],
  },
  {
    title: "Pagos y morosidad",
    description:
      "Registro de pagos, cuotas pendientes, alertas de vencimiento, ingresos mensuales y control de deudas.",
    icon: CreditCard,
    items: ["Pagos", "Deudas", "Alertas", "Ingresos"],
  },
  {
    title: "Asistencia y acceso",
    description:
      "Control de asistencia de socios, entradas por día, validación de membresía y acceso con QR o código.",
    icon: QrCode,
    items: ["Asistencia", "QR", "Accesos", "Validación"],
  },
  {
    title: "Clases y reservas",
    description:
      "Agenda de clases, cupos, horarios, entrenadores, reservas y control de participación.",
    icon: CalendarCheck,
    items: ["Clases", "Reservas", "Cupos", "Horarios"],
  },
  {
    title: "Reportes del gimnasio",
    description:
      "Reportes de ingresos, socios activos, vencimientos, asistencia, retención y rendimiento del negocio.",
    icon: BarChart3,
    items: ["Ingresos", "Socios", "Asistencia", "Retención"],
  },
];

const businessTypes = [
  "Gimnasios",
  "Centros fitness",
  "Crossfit",
  "Academias deportivas",
  "Escuelas de baile",
  "Entrenadores personales",
  "Centros de entrenamiento",
  "Box funcional",
];

const benefits = [
  "Control de socios activos e inactivos",
  "Alertas de membresías por vencer",
  "Menos pérdidas por pagos atrasados",
  "Registro claro de pagos mensuales",
  "Mejor control de asistencia",
  "Reportes de ingresos y retención",
  "Agenda de clases y reservas",
  "Mejor experiencia para socios",
];

const implementationSteps = [
  {
    title: "Diagnóstico del gimnasio",
    description:
      "Se revisan planes, cantidad de socios, forma de cobro, asistencia, clases, entrenadores y operación diaria.",
  },
  {
    title: "Definición de módulos",
    description:
      "Se define si necesitas membresías, pagos, acceso QR, reservas, rutinas, reportes o control de entrenadores.",
  },
  {
    title: "Configuración inicial",
    description:
      "Se configuran planes, usuarios, datos base, permisos, horarios, servicios y parámetros del negocio.",
  },
  {
    title: "Pruebas de operación",
    description:
      "Se validan registros de socios, pagos, asistencia, vencimientos, reportes y flujos principales.",
  },
  {
    title: "Capacitación y soporte",
    description:
      "Se capacita al personal administrativo para usar el sistema con seguridad desde el primer día.",
  },
];

export function GymSystemSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Sistema para gimnasios</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Administra socios, membresías, pagos y asistencia con mayor control
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Una solución pensada para gimnasios y centros de entrenamiento que
            necesitan ordenar pagos, controlar vencimientos, medir asistencia y
            mejorar la gestión de socios.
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
                <Dumbbell className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios fitness con clientes recurrentes
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                El sistema puede ajustarse según el tipo de entrenamiento,
                cantidad de socios, clases, horarios, entrenadores, pagos y
                modelo de membresía.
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
                Menos morosidad, más orden y mejor control de socios
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                En un gimnasio, el control de pagos y vencimientos es el pulso
                financiero. Un sistema bien diseñado ayuda a reducir olvidos,
                pérdidas y desorden administrativo.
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
                Se adapta a la forma en que tu gimnasio cobra, controla y atiende
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                No todos los gimnasios manejan los mismos planes. Primero se
                entiende el modelo de negocio, luego se define el sistema.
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
                title: "Vencimientos claros",
                description: "Alertas para renovar planes y evitar pérdidas.",
                icon: AlertTriangle,
              },
              {
                title: "Acceso controlado",
                description: "Validación de socios mediante QR o código.",
                icon: ShieldCheck,
              },
              {
                title: "Pagos ordenados",
                description: "Historial de pagos, cuotas y deudas.",
                icon: IdCard,
              },
              {
                title: "Horarios y clases",
                description: "Reservas, cupos y agenda de entrenamiento.",
                icon: Clock,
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
