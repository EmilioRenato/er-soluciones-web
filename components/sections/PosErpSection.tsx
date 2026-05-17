import { CheckCircle2 } from "lucide-react";
import { modules } from "@/data/modules";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { DashboardMockup } from "@/components/ui/DashboardMockup";

export function PosErpSection() {
  return (
    <section id="pos-erp" className="relative overflow-hidden px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.18),transparent_35%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <SectionBadge>Producto principal</SectionBadge>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Sistema POS/ERP para negocios que necesitan control real
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Una solución completa para administrar ventas, inventario, caja,
            compras, clientes, proveedores, reportes y facturación electrónica
            desde una plataforma sólida y adaptable.
          </p>

          <div className="mt-8 rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.04] p-6">
            <p className="text-lg font-bold text-cyan-100">
              No es un sistema genérico.
            </p>
            <p className="mt-2 leading-7 text-slate-300">
              Es una plataforma pensada para negocios que necesitan control
              operativo, trazabilidad, permisos por usuario y reportes claros.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {modules.map((module) => (
              <div key={module} className="flex items-center gap-3 text-slate-300">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                <span>{module}</span>
              </div>
            ))}
          </div>
        </div>

        <DashboardMockup />
      </div>
    </section>
  );
}
