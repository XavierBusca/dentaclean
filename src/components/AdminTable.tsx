"use client";

import { useMemo, useState } from "react";

const services = [
  "Limpieza dental",
  "Blanqueamiento",
  "Ortodoncia",
  "Empastes",
  "Endodoncia",
  "Urgencias",
  "Otra consulta"
];

export default function AppointmentForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: services[0],
    preferredDate: "",
    message: ""
  });

  const canSubmit = useMemo(() => {
    return form.fullName.trim().length >= 2 && form.phone.trim().length >= 6 && form.service.trim().length >= 2;
  }, [form]);

  async function submit() {
    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "No se pudo enviar la solicitud.");
      }

      setStatus("success");
      setForm({
        fullName: "",
        phone: "",
        email: "",
        service: services[0],
        preferredDate: "",
        message: ""
      });
    } catch (e: any) {
      setStatus("error");
      setError(e?.message ?? "Error inesperado");
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form
        className="rounded-2xl border p-6 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          if (canSubmit && status !== "loading") void submit();
        }}
        aria-describedby="form-help"
      >
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium">Nombre y apellidos *</span>
            <input
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              required
              minLength={2}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Teléfono *</span>
            <input
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              required
              minLength={6}
              inputMode="tel"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Email (opcional)</span>
            <input
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              type="email"
              autoComplete="email"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Servicio *</span>
            <select
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={form.service}
              onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
            >
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium">Fecha preferida (opcional)</span>
            <input
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={form.preferredDate}
              onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
              placeholder="Ej: martes por la tarde"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Mensaje (opcional)</span>
            <textarea
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              maxLength={500}
              rows={4}
              placeholder="Cuéntanos brevemente tu caso…"
            />
          </label>

          <p id="form-help" className="text-xs text-slate-500">
            Al enviar, aceptas que te contactemos para confirmar la cita. No compartimos tus datos.
          </p>

          <button
            className="w-full rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-50"
            type="submit"
            disabled={!canSubmit || status === "loading"}
          >
            {status === "loading" ? "Enviando…" : "Enviar solicitud"}
          </button>

          {status === "success" ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
              ✅ Solicitud enviada. Te contactamos pronto para confirmar.
            </div>
          ) : null}

          {status === "error" ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
              ❌ {error ?? "Error al enviar."}
            </div>
          ) : null}
        </div>
      </form>

      <aside className="rounded-2xl border bg-slate-50 p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Qué pasa después</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>Recibimos tu solicitud en el momento.</li>
          <li>Te contactamos por teléfono o WhatsApp.</li>
          <li>Confirmamos día/hora y te damos indicaciones.</li>
        </ol>

        <div className="mt-6 rounded-2xl bg-white p-4">
          <div className="text-sm font-semibold">Tip</div>
          <p className="mt-1 text-sm text-slate-700">
            Si es una urgencia, indica “URGENTE” en el mensaje y te priorizamos.
          </p>
        </div>
      </aside>
    </div>
  );
}