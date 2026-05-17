import {
  BellRing,
  CheckCircle2,
  ChefHat,
  Clock,
  CreditCard,
  Utensils,
} from "lucide-react";

const tables = [
  { name: "Mesa 01", status: "Ocupada", total: "$42.80" },
  { name: "Mesa 02", status: "Libre", total: "$0.00" },
  { name: "Mesa 03", status: "Pedido", total: "$18.50" },
  { name: "Mesa 04", status: "Cuenta", total: "$67.20" },
];

const orders = [
  { item: "Hamburguesa clásica", qty: "2", state: "Cocina" },
  { item: "Café americano", qty: "1", state: "Barra" },
  { item: "Pizza familiar", qty: "1", state: "Listo" },
];

export function RestaurantMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-violet-600/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Restaurante Control
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">Mesas / Cocina / Caja</h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            En servicio
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {tables.map((table) => (
            <div
              key={table.name}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                  <Utensils className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-bold text-slate-300">
                  {table.status}
                </span>
              </div>
              <p className="text-sm font-black text-white">{table.name}</p>
              <p className="mt-1 text-2xl font-black text-cyan-100">{table.total}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_0.9fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <ChefHat className="h-5 w-5 text-cyan-300" />
              <p className="text-sm font-semibold text-white">Comandas activas</p>
            </div>

            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.item}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{order.item}</p>
                    <p className="text-[11px] text-slate-500">Cantidad: {order.qty}</p>
                  </div>
                  <p className="text-xs font-black text-cyan-200">{order.state}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-violet-300" />
              <p className="text-sm font-semibold text-white">Caja</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Ventas turno</p>
                <p className="mt-1 text-2xl font-black text-white">$628.40</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Pedidos activos</p>
                <p className="mt-1 text-2xl font-black text-white">12</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4">
            <BellRing className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-sm font-black text-white">Pedido listo</p>
              <p className="text-xs text-slate-400">Mesa 03 esperando entrega</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-violet-300/20 bg-violet-300/[0.06] p-4">
            <Clock className="h-5 w-5 text-violet-300" />
            <div>
              <p className="text-sm font-black text-white">Tiempo promedio</p>
              <p className="text-xs text-slate-400">14 minutos por pedido</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
