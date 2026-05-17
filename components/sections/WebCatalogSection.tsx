import {
  BadgeCheck,
  BookOpenText,
  CheckCircle2,
  Globe2,
  ImageIcon,
  LayoutTemplate,
  Mail,
  MessageCircle,
  MousePointerClick,
  Search,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

const modules = [
  {
    title: "Página web empresarial",
    description:
      "Sitios web modernos para presentar tu negocio, servicios, beneficios, contacto y propuesta de valor.",
    icon: Globe2,
    items: ["Inicio", "Servicios", "Contacto", "SEO básico"],
  },
  {
    title: "Landing page comercial",
    description:
      "Página enfocada en vender una oferta, captar clientes, presentar un producto o recibir solicitudes.",
    icon: MousePointerClick,
    items: ["CTA", "Conversión", "Oferta", "WhatsApp"],
  },
  {
    title: "Catálogo digital",
    description:
      "Catálogo online para mostrar productos, categorías, precios referenciales, fotos y contacto directo.",
    icon: ShoppingBag,
    items: ["Productos", "Categorías", "Fotos", "Consulta"],
  },
  {
    title: "Menú digital",
    description:
      "Menú para restaurantes, cafeterías o bares con categorías, platos, precios, imágenes y acceso por QR.",
    icon: BookOpenText,
    items: ["QR", "Platos", "Precios", "Promos"],
  },
  {
    title: "Portafolio profesional",
    description:
      "Web para profesionales, técnicos, marcas personales o negocios de servicios que quieren generar confianza.",
    icon: BadgeCheck,
    items: ["Perfil", "Servicios", "Experiencia", "Contacto"],
  },
  {
    title: "Integración con contacto",
    description:
      "Botones y flujos para WhatsApp, correo, formularios, llamadas o solicitudes de diagnóstico.",
    icon: MessageCircle,
    items: ["WhatsApp", "Correo", "Formulario", "Leads"],
  },
];

const benefits = [
  "Mejor presencia digital",
  "Más confianza para clientes nuevos",
  "Contacto directo por WhatsApp",
  "Catálogo disponible todo el día",
  "Diseño adaptable a celular",
  "Información clara de productos o servicios",
  "Mejor imagen profesional",
  "Base lista para crecer a sistemas más avanzados",
];

const implementationSteps = [
  {
    title: "Diagnóstico de marca",
    description:
      "Se revisa qué vendes, a quién vendes, qué quieres comunicar y qué acción debe tomar el visitante.",
  },
  {
    title: "Estructura comercial",
    description:
      "Se define la arquitectura de la web: secciones, mensajes, llamados a la acción y flujo de conversión.",
  },
  {
    title: "Diseño visual",
    description:
      "Se crea una interfaz moderna, responsive, profesional y alineada con el tipo de negocio.",
  },
  {
    title: "Desarrollo",
    description:
      "Se construye la web o catálogo con tecnología moderna, buena estructura, rendimiento y SEO básico.",
  },
  {
    title: "Publicación",
    description:
      "Se deja lista para dominio, hosting, WhatsApp, correo y futuras mejoras según crecimiento.",
  },
];

export function WebCatalogSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <SectionBadge>Web y catálogos digitales</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Presencia digital profesional para negocios que quieren vender mejor
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Una página web o catálogo digital no debe ser solo una tarjeta bonita.
            Debe comunicar confianza, mostrar lo que ofreces y facilitar que el
            cliente te contacte.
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
                <Smartphone className="h-8 w-8" />
              </div>

              <h3 className="text-3xl font-black text-white">
                Ideal para negocios que quieren verse profesionales en internet
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Esta solución es ideal para emprendedores, tiendas, restaurantes,
                profesionales, servicios técnicos, marcas personales, centros
                estéticos, gimnasios y negocios que quieren recibir contactos
                desde internet.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Emprendimientos",
                  "Profesionales",
                  "Tiendas",
                  "Restaurantes",
                  "Servicios técnicos",
                  "Marcas personales",
                  "Centros estéticos",
                  "Negocios locales",
                ].map((type) => (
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
                Más confianza, más claridad y más contactos
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Un cliente que no te conoce necesita entender rápido qué haces,
                qué ofreces y cómo contactarte. Una web bien diseñada reduce
                dudas y aumenta confianza.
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
                Diseño orientado a confianza, conversión y crecimiento
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                Primero se define qué debe comunicar la web. Después se diseña y
                desarrolla para que se vea profesional y ayude a conseguir
                contactos.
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
                title: "SEO básico",
                description: "Estructura preparada para aparecer mejor en Google.",
                icon: Search,
              },
              {
                title: "Diseño responsive",
                description: "Correcto en celular, tablet y escritorio.",
                icon: Smartphone,
              },
              {
                title: "Identidad visual",
                description: "Diseño alineado con tu marca y tipo de cliente.",
                icon: ImageIcon,
              },
              {
                title: "Plantilla escalable",
                description: "Lista para crecer con más páginas o funciones.",
                icon: LayoutTemplate,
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
