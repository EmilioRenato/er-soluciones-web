import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Scissors,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";

const appointments = [
  { time: "09:00", client: "María G.", service: "Corte + peinado" },
  { time: "10:30", client: "Carlos M.", service: "Consulta" },
  { time: "12:00", client: "Andrea P.", service: "Tratamiento" },
];

const stats = [
  {
    label: "Citas hoy",
    value: "18",
    icon: CalendarCheck,
  },
  {
    label: "Clientes activos",
    value: "426",
    icon: UsersRound,
  },
  {
    label: "Ingresos día",
    value: "$340",
    icon: CreditCard,
  },
  {
    label: "Servicios",
    value: "24",
    icon: Scissors,
  },
];

export function AppointmentsMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/20 via-cyan-500/20 to-violet-600/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Agenda Control
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">
              Citas / Clientes / Servicios
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Disponible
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
              <CalendarCheck className="h-5 w-5 text-cyan-300" />
              <p className="text-sm font-semibold text-white">Agenda del día</p>
            </div>

            <div className="space-y-3">
              {appointments.map((appointment) => (
                <div
                  key={`${appointment.time}-${appointment.client}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-200">
                      {appointment.client}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {appointment.service}
                    </p>
                  </div>
                  <p className="text-xs font-black text-cyan-200">
                    {appointment.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 flex items-center gap-2">
              <UserRoundCheck className="h-5 w-5 text-violet-300" />
              <p className="text-sm font-semibold text-white">Profesionales</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Disponibles</p>
                <p className="mt-1 text-2xl font-black text-white">6</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Ocupación</p>
                <p className="mt-1 text-2xl font-black text-white">82%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4">
            <Clock className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-sm font-black text-white">Próxima cita</p>
              <p className="text-xs text-slate-400">En 25 minutos</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-violet-300/20 bg-violet-300/[0.06] p-4">
            <CreditCard className="h-5 w-5 text-violet-300" />
            <div>
              <p className="text-sm font-black text-white">Comisiones</p>
              <p className="text-xs text-slate-400">Por profesional</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
