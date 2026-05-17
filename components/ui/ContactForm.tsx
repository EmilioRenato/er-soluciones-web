"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import { BRAND } from "@/lib/constants";

const solutionOptions = [
  "Sistema POS/ERP",
  "Sistema para restaurantes",
  "Sistema para gimnasios",
  "Sistema de citas y servicios",
  "Sistema de inventario",
  "Página web o catálogo digital",
  "Sistema a medida",
  "Automatización empresarial",
  "Otra solución informática",
];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    city: "",
    phone: "",
    solution: "Sistema POS/ERP",
    message: "",
  });

  function updateField(
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function openWhatsApp() {
    const message = `
Hola, quiero solicitar información sobre una solución informática.

Nombre: ${form.name || "No indicado"}
Negocio: ${form.business || "No indicado"}
Ciudad: ${form.city || "No indicada"}
WhatsApp: ${form.phone || "No indicado"}
Tipo de solución: ${form.solution}
Mensaje: ${form.message || "Quiero recibir información y una cotización."}
`.trim();

    const url = `https://wa.me/${BRAND.whatsappInternational}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-200">
          Contacto directo
        </p>

        <h2 className="mt-5 text-3xl font-black tracking-tight text-white">
          Hablemos de tu negocio y la solución que necesitas
        </h2>

        <p className="mt-5 leading-8 text-slate-400">
          Puedes escribirme directamente por WhatsApp o correo. Cuéntame qué tipo
          de negocio tienes, qué problema quieres resolver y qué solución estás
          buscando.
        </p>

        <div className="mt-8 space-y-4">
          <a
            href={`https://wa.me/${BRAND.whatsappInternational}`}
            target="_blank"
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.05]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="font-black text-white">WhatsApp</p>
              <p className="text-sm text-slate-400">{BRAND.whatsapp}</p>
            </div>
          </a>

          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.05]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <p className="font-black text-white">Correo</p>
              <p className="text-sm text-slate-400">{BRAND.email}</p>
            </div>
          </a>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-300/10 text-violet-300">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <p className="font-black text-white">Ubicación</p>
              <p className="text-sm text-slate-400">{BRAND.country}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
          <p className="font-black text-cyan-100">Recomendación para cotizar</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Mientras más claro expliques tu negocio, cantidad de usuarios,
            módulos necesarios y problema actual, más precisa será la propuesta.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
              <UserRound className="h-4 w-4 text-cyan-300" />
              Nombre
            </span>
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Tu nombre"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
            />
          </label>

          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
              <Building2 className="h-4 w-4 text-cyan-300" />
              Negocio
            </span>
            <input
              name="business"
              value={form.business}
              onChange={updateField}
              placeholder="Nombre del negocio"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
            />
          </label>

          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
              <MapPin className="h-4 w-4 text-cyan-300" />
              Ciudad
            </span>
            <input
              name="city"
              value={form.city}
              onChange={updateField}
              placeholder="Ej: Cuenca, Quito, Guayaquil"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
            />
          </label>

          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
              <Phone className="h-4 w-4 text-cyan-300" />
              WhatsApp
            </span>
            <input
              name="phone"
              value={form.phone}
              onChange={updateField}
              placeholder="Tu número de contacto"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
            />
          </label>
        </div>

        <label className="mt-5 block">
          <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
            <Send className="h-4 w-4 text-cyan-300" />
            Tipo de solución
          </span>
          <select
            name="solution"
            value={form.solution}
            onChange={updateField}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm text-white outline-none transition focus:border-cyan-300/50"
          >
            {solutionOptions.map((option) => (
              <option key={option} value={option} className="bg-slate-950">
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="mt-5 block">
          <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
            <MessageCircle className="h-4 w-4 text-cyan-300" />
            Mensaje
          </span>
          <textarea
            name="message"
            value={form.message}
            onChange={updateField}
            rows={6}
            placeholder="Cuéntame qué necesitas, qué problema quieres resolver, cuántos usuarios tendría el sistema o qué tipo de negocio manejas."
            className="w-full resize-none rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
          />
        </label>

        <button
          type="button"
          onClick={openWhatsApp}
          className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-4 text-sm font-black text-white shadow-2xl shadow-blue-950/40 transition hover:-translate-y-0.5"
        >
          Enviar solicitud por WhatsApp
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>

        <p className="mt-4 text-center text-xs leading-6 text-slate-500">
          El formulario prepara un mensaje y lo envía por WhatsApp. No guarda
          datos en la web.
        </p>
      </div>
    </div>
  );
}
