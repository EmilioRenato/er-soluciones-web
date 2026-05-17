import {
  AlertTriangle,
  ArrowDownUp,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  PackageCheck,
  Warehouse,
} from "lucide-react";

const products = [
  { code: "PRD-001", name: "Producto A", stock: "48 und" },
  { code: "PRD-002", name: "Producto B", stock: "12 und" },
  { code: "PRD-003", name: "Producto C", stock: "Bajo" },
];

const stats = [
  {
    label: "Productos",
    value: "1,248",
    icon: Boxes,
  },
  {
    label: "Movimientos hoy",
    value: "86",
    icon: ArrowDownUp,
  },
  {
    label: "Stock bajo",
    value: "17",
    icon: AlertTriangle,
  },
  {
    label: "Conteos activos",
    value: "3",
    icon: ClipboardCheck,
  },
];

export function InventoryMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/20 via-cyan-500/20 to-violet-600/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Inventario Control
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">
              Stock / Kardex / Bodegas
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Sincronizado
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="mt-1 text-2xl font-black text-white">{item.value}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_0.9fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <PackageCheck className="h-5 w-5 text-cyan-300" />
              <p className="text-sm font-semibold text-white">Productos críticos</p>
            </div>

            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product.code}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-200">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{product.code}</p>
                  </div>
                  <p
                    className={[
                      "text-xs font-black",
                      product.stock === "Bajo"
                        ? "text-amber-300"
                        : "text-cyan-200",
                    ].join(" ")}
                  >
                    {product.stock}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <Warehouse className="h-5 w-5 text-violet-300" />
              <p className="text-sm font-semibold text-white">Bodegas</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Principal</p>
                <p className="mt-1 text-2xl font-black text-white">842</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Sucursal / reserva</p>
                <p className="mt-1 text-2xl font-black text-white">406</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4">
            <ArrowDownUp className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-sm font-black text-white">Entrada registrada</p>
              <p className="text-xs text-slate-400">Compra de proveedor</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-violet-300/20 bg-violet-300/[0.06] p-4">
            <ClipboardCheck className="h-5 w-5 text-violet-300" />
            <div>
              <p className="text-sm font-black text-white">Conteo físico</p>
              <p className="text-xs text-slate-400">Diferencias detectadas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
