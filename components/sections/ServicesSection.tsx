import { services } from "@/data/services";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function ServicesSection() {
  return (
    <section id="servicios" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionBadge>Servicios principales</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Soluciones informáticas para negocios que necesitan operar mejor
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Desde sistemas POS hasta automatización de procesos, el objetivo es
            simple: más control, menos errores y decisiones más claras.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <FadeIn key={service.title} delay={index * 0.04}>
                <article className="premium-card group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.06]">
                  <div className="relative z-10">
                    <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-cyan-200">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-xl font-black text-white">
                      {service.title}
                    </h3>
                    <p className="mt-4 leading-7 text-slate-400">
                      {service.description}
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
