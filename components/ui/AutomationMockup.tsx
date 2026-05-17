import {
  BellRing,
  CheckCircle2,
  FileText,
  MailCheck,
  RefreshCcw,
  Settings2,
  Workflow,
} from "lucide-react";

const automations = [
  { name: "Reporte diario", state: "Enviado" },
  { name: "Alerta de stock", state: "Activa" },
  { name: "Recordatorio de pago", state: "Programado" },
];

const stats = [
  {
    label: "Tareas",
    value: "24",
    icon: Workflow,
  },
  {
    label: "Alertas",
    value: "8",
    icon: BellRing,
  },
  {
    label: "Reportes",
    value: "Auto",
    icon: FileText,
  },
  {
    label: "Procesos",
    value: "Fluyendo",
    icon: RefreshCcw,
  },
];

export function AutomationMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/20 via-cyan-500/20 to-violet-600/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Automatización
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">
              Alertas / Reportes / Flujos
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Activo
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
              <Settings2 className="h-5 w-5 text-cyan-300" />
              <p className="text-sm font-semibold text-white">Flujos activos</p>
            </div>

            <div className="space-y-3">
              {automations.map((automation) => (
                <div
                  key={automation.name}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <p className="text-xs font-semibold text-slate-200">
                    {automation.name}
                  </p>
                  <p className="text-xs font-black text-cyan-200">
                    {automation.state}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <MailCheck className="h-5 w-5 text-violet-300" />
              <p className="text-sm font-semibold text-white">Notificaciones</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Correo</p>
                <p className="mt-1 text-xl font-black text-white">Listo</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">WhatsApp</p>
                <p className="mt-1 text-xl font-black text-white">Base</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4">
          <p className="text-sm font-black text-white">Menos tareas manuales</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Flujos automáticos para reportes, alertas, documentos y seguimiento.
          </p>
        </div>
      </div>
    </div>
  );
}
