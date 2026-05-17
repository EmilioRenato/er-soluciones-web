import {
  BarChart3,
  BellRing,
  CheckCircle2,
  Clock,
  FileText,
  GitBranch,
  MailCheck,
  MessageCircle,
  RefreshCcw,
  Repeat2,
  Rocket,
  Settings2,
  Workflow,
  Zap,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Reportes automáticos",
    description:
      "Generación de reportes diarios, semanales o mensuales para ventas, inventario, pagos, procesos o indicadores.",
    icon: BarChart3,
    items: ["Reportes", "Indicadores", "Envíos", "Resumen"],
  },
  {
    title: "Alertas y recordatorios",
    description:
      "Avisos para vencimientos, pagos, stock bajo, tareas pendientes, citas, renovaciones o eventos importantes.",
    icon: BellRing,
    items: ["Alertas", "Pagos", "Stock", "Vencimientos"],
  },
  {
    title: "Generación de documentos",
    description:
      "Creación automática de documentos, comprobantes, reportes, formatos, archivos o respaldos operativos.",
    icon: FileText,
    items: ["PDF", "Formatos", "Archivos", "Documentos"],
  },
  {
    title: "Integraciones",
    description:
      "Conexión entre herramientas, bases de datos, correos, formularios, sistemas internos o procesos existentes.",
    icon: GitBranch,
    items: ["Sistemas", "Datos", "Correos", "Conexiones"],
  },
  {
    title: "Flujos de aprobación",
    description:
      "Procesos internos con estados, responsables, revisión, aprobación, rechazo y seguimiento.",
    icon: Workflow,
    items: ["Estados", "Responsables", "Aprobación", "Seguimiento"],
  },
  {
    title: "Dashboards operativos",
    description:
      "Paneles para ver información clave sin buscar en hojas, mensajes, archivos o sistemas separados.",
    icon: Settings2,
    items: ["Paneles", "Datos", "Control", "Visibilidad"],
  },
];

const businessTypes = [
  "Pymes con tareas repetitivas",
  "Negocios que usan mucho Excel",
  "Equipos administrativos",
  "Empresas con reportes manuales",
  "Operaciones con alertas críticas",
  "Negocios con seguimiento de pagos",
  "Áreas de ventas o inventario",
  "Procesos internos con aprobaciones",
];

const benefits = [
  "Menos tareas repetitivas",
  "Menos errores humanos",
  "Reportes listos sin hacerlos a mano",
  "Alertas antes de que sea tarde",
  "Más tiempo para tareas importantes",
  "Mejor seguimiento interno",
  "Procesos más claros",
  "Información disponible más rápido",
];

const implementationSteps = [
  {
    title: "Detección",
    description:
      "Se identifican tareas repetitivas, reportes manuales, alertas perdidas y procesos lentos.",
  },
  {
    title: "Diseño del flujo",
    description:
      "Se define qué debe automatizarse, cuándo debe ejecutarse y qué resultado debe generar.",
  },
  {
    title: "Construcción",
    description:
      "Se desarrolla el flujo, reporte, alerta, integración o proceso automático necesario.",
  },
  {
    title: "Validación",
    description:
      "Se prueba con casos reales para verificar que la automatización funcione correctamente.",
  },
  {
    title: "Ajuste y soporte",
    description:
      "Se ajusta según la operación real y se deja documentado para su uso continuo.",
  },
];

export function AutomationSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Automatización empresarial</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Automatiza tareas repetitivas, reportes, alertas y procesos internos
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Muchas empresas pierden tiempo haciendo manualmente tareas que pueden
            fluir solas: reportes, alertas, documentos, recordatorios,
            integraciones y seguimiento.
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
                <Zap className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios donde el tiempo se pierde en tareas repetidas
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Si tu equipo repite los mismos reportes, revisa los mismos datos
                o envía los mismos avisos cada día, una automatización puede
                ahorrar tiempo y reducir errores.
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
                Menos operación manual, más tiempo para dirigir el negocio
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Automatizar no es reemplazar criterio. Es quitarle al equipo el
                peso de tareas repetitivas para que pueda enfocarse en decidir,
                vender y mejorar.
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
              <SectionBadge>Proceso</SectionBadge>
              <h3 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
                Primero se identifica la tarea repetitiva, luego se automatiza con lógica
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                Una buena automatización debe ser clara, medible y útil. No se
                automatiza por moda, se automatiza donde el negocio realmente
                gana tiempo o control.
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
                title: "Recordatorios",
                description: "Avisos para pagos, tareas, citas o vencimientos.",
                icon: MessageCircle,
              },
              {
                title: "Correos automáticos",
                description: "Envío de reportes, alertas o documentos.",
                icon: MailCheck,
              },
              {
                title: "Procesos recurrentes",
                description: "Tareas que se ejecutan de forma programada.",
                icon: Repeat2,
              },
              {
                title: "Ahorro de tiempo",
                description: "Menos pasos manuales en la operación diaria.",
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
