import {
  BarChart3,
  Blocks,
  CheckCircle2,
  Database,
  GitBranch,
  KeyRound,
  Layers3,
  LockKeyhole,
  Puzzle,
  Rocket,
  SearchCheck,
  Settings2,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Análisis de procesos",
    description:
      "Se estudia cómo trabaja tu negocio para detectar problemas, reglas internas, cuellos de botella y oportunidades de mejora.",
    icon: SearchCheck,
    items: ["Procesos", "Reglas", "Flujos", "Problemas"],
  },
  {
    title: "Módulos personalizados",
    description:
      "Se crean módulos según las áreas reales del negocio: operaciones, clientes, inventario, reportes, usuarios o administración.",
    icon: Blocks,
    items: ["Módulos", "Áreas", "Flujos", "Operación"],
  },
  {
    title: "Reportes específicos",
    description:
      "Reportes diseñados según los indicadores que realmente necesitas para controlar y decidir mejor.",
    icon: BarChart3,
    items: ["Indicadores", "Reportes", "Dashboards", "Datos"],
  },
  {
    title: "Permisos y seguridad",
    description:
      "Control de accesos por usuario, roles, acciones críticas, módulos sensibles y trazabilidad interna.",
    icon: LockKeyhole,
    items: ["Usuarios", "Roles", "Permisos", "Seguridad"],
  },
  {
    title: "Integraciones",
    description:
      "Conexión con sistemas existentes, archivos, bases de datos, correos, reportes o procesos externos.",
    icon: GitBranch,
    items: ["Sistemas", "APIs", "Datos", "Conexiones"],
  },
  {
    title: "Escalabilidad",
    description:
      "Arquitectura preparada para crecer con nuevos módulos, usuarios, reportes y necesidades futuras.",
    icon: Rocket,
    items: ["Crecimiento", "Módulos", "Usuarios", "Futuro"],
  },
];

const businessTypes = [
  "Pymes con procesos propios",
  "Empresas en crecimiento",
  "Negocios con reglas internas",
  "Equipos administrativos",
  "Operaciones con reportes complejos",
  "Empresas que usan Excel en exceso",
  "Negocios que necesitan trazabilidad",
  "Proyectos empresariales personalizados",
];

const benefits = [
  "Sistema adaptado a tu operación real",
  "Menos dependencia de procesos manuales",
  "Reportes según tus indicadores",
  "Control de usuarios y permisos",
  "Mejor trazabilidad interna",
  "Automatización de flujos propios",
  "Base preparada para crecer",
  "Mayor orden operativo",
];

const implementationSteps = [
  {
    title: "Levantamiento",
    description:
      "Se analiza el negocio, áreas, usuarios, problemas, reglas internas y procesos actuales.",
  },
  {
    title: "Diseño de solución",
    description:
      "Se define arquitectura, módulos, flujos, pantallas, permisos, datos y alcance del proyecto.",
  },
  {
    title: "Desarrollo",
    description:
      "Se construyen los módulos acordados con enfoque en estabilidad, claridad y uso real.",
  },
  {
    title: "Pruebas",
    description:
      "Se validan flujos, permisos, datos, reportes y casos reales antes de la entrega.",
  },
  {
    title: "Implementación",
    description:
      "Se instala, configura, capacita y acompaña la puesta en marcha del sistema.",
  },
];

export function CustomSoftwareSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Sistemas a medida</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Software diseñado para procesos que no encajan en soluciones comunes
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Cuando tu negocio tiene reglas propias, flujos internos específicos o
            necesidades que una solución estándar no cubre, se puede construir un
            sistema adaptado a tu operación.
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
                <Puzzle className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios que necesitan algo propio
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Un sistema a medida tiene sentido cuando tu operación tiene
                reglas, controles, reportes o procesos que no se resuelven bien
                con una herramienta genérica.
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
                Más ajuste, más control y menos trabajo forzado
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Un sistema a medida evita que el negocio se doble para encajar en
                una herramienta ajena. La tecnología se ajusta a la operación, no
                al revés.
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
                Primero se entiende el negocio, luego se construye el sistema
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                El desarrollo a medida no empieza con código. Empieza entendiendo
                el problema, el proceso y el resultado que necesita el negocio.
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
                title: "Base de datos",
                description: "Información centralizada y estructurada.",
                icon: Database,
              },
              {
                title: "Flujos internos",
                description: "Procesos según la operación real.",
                icon: Workflow,
              },
              {
                title: "Configuración",
                description: "Parámetros y reglas ajustables.",
                icon: Settings2,
              },
              {
                title: "Accesos",
                description: "Usuarios, permisos y acciones sensibles.",
                icon: KeyRound,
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
