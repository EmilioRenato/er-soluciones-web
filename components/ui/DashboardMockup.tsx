import {
  BarChart3,
  Boxes,
  CircleDollarSign,
  FileCheck2,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  UsersRound,
} from "lucide-react";

const cards = [
  {
    label: "Ventas del día",
    value: "$2,840",
    icon: CircleDollarSign,
    detail: "+18% vs. ayer",
  },
  {
    label: "Inventario",
    value: "1,248",
    icon: Boxes,
    detail: "Productos activos",
  },
  {
    label: "Facturación SRI",
    value: "OK",
    icon: FileCheck2,
    detail: "Documentos emitidos",
  },
  {
    label: "Caja",
    value: "$740",
    icon: ShoppingCart,
    detail: "Cierre parcial",
  },
];

const modules = [
  "Ventas",
  "Inventario",
  "Caja",
  "Compras",
  "Reportes",
  "SRI",
  "Retenciones",
  "Usuarios",
];

const sales = [
  { item: "Venta #001248", status: "Autorizada", amount: "$128.40" },
  { item: "Venta #001249", status: "Pendiente", amount: "$84.90" },
  { item: "Venta #001250", status: "Autorizada", amount: "$216.70" },
];

export function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/25 via-violet-600/20 to-cyan-400/10 blur-3xl" />
      <div className="absolute -right-6 top-10 hidden rounded-2xl border border-cyan-300/20 bg-slate-950/90 px-4 py-3 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl md:block">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Margen operativo</p>
            <p className="text-sm font-black text-white">Controlado</p>
          </div>
        </div>
      </div>

      <div className="absolute -left-4 bottom-14 hidden rounded-2xl border border-violet-300/20 bg-slate-950/90 px-4 py-3 shadow-2xl shadow-violet-950/30 backdrop-blur-xl md:block">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-300/10 text-violet-200">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Permisos</p>
            <p className="text-sm font-black text-white">Por usuario</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Panel Empresarial
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">POS / ERP Control</h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Operativo
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {cards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/25 hover:bg-white/[0.06]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-cyan-200">
                  <Icon className="h-5 w-5" />
                </div>

                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="mt-1 text-2xl font-black text-white">{item.value}</p>
                <p className="mt-2 text-xs text-slate-500">{item.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Reportes claros</p>
                <p className="text-xs text-slate-400">
                  Ventas, stock y caja en tiempo real
                </p>
              </div>
              <BarChart3 className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="space-y-3">
              <div className="h-2 w-full rounded-full bg-slate-800">
                <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800">
                <div className="h-2 w-[64%] rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800">
                <div className="h-2 w-[74%] rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <ReceiptText className="h-5 w-5 text-violet-300" />
              <p className="text-sm font-semibold text-white">Últimas ventas</p>
            </div>

            <div className="space-y-3">
              {sales.map((sale) => (
                <div
                  key={sale.item}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{sale.item}</p>
                    <p className="text-[11px] text-slate-500">{sale.status}</p>
                  </div>
                  <p className="text-xs font-black text-cyan-200">{sale.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UsersRound className="h-5 w-5 text-cyan-300" />
              <p className="text-sm font-semibold text-white">Módulos activos</p>
            </div>
            <p className="text-xs text-slate-500">12 disponibles</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {modules.map((module) => (
              <span
                key={module}
                className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100"
              >
                {module}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
