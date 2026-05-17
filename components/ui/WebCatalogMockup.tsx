import {
  CheckCircle2,
  Globe2,
  ImageIcon,
  MessageCircle,
  MousePointerClick,
  ShoppingBag,
  Smartphone,
} from "lucide-react";

const catalogItems = [
  { name: "Producto destacado", price: "$29.99", tag: "Disponible" },
  { name: "Servicio premium", price: "Cotizar", tag: "Popular" },
  { name: "Combo especial", price: "$49.99", tag: "Nuevo" },
];

export function WebCatalogMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/20 via-cyan-500/20 to-violet-600/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Presencia Digital
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">
              Web / Catálogo / WhatsApp
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Online
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-950/50 to-violet-950/40 p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
              <Globe2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xl font-black text-white">Tu negocio en línea</p>
              <p className="text-sm text-slate-400">Diseño premium orientado a clientes</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {["Servicios", "Productos", "Contacto"].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center text-xs font-bold text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_0.9fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-cyan-300" />
              <p className="text-sm font-semibold text-white">Catálogo digital</p>
            </div>

            <div className="space-y-3">
              {catalogItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{item.name}</p>
                    <p className="text-[11px] text-slate-500">{item.tag}</p>
                  </div>
                  <p className="text-xs font-black text-cyan-200">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-violet-300" />
              <p className="text-sm font-semibold text-white">Conversión</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Consultas WhatsApp</p>
                <p className="mt-1 text-2xl font-black text-white">Directo</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Diseño responsive</p>
                <p className="mt-1 text-2xl font-black text-white">100%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { title: "Diseño visual", icon: ImageIcon },
            { title: "CTA claro", icon: MousePointerClick },
            { title: "WhatsApp", icon: MessageCircle },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4"
              >
                <Icon className="h-5 w-5 shrink-0 text-cyan-300" />
                <p className="text-sm font-black text-white">{item.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
