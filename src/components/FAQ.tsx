const faqs = [
  { q: "¿La primera visita incluye diagnóstico?", a: "Sí. Revisamos tu caso y te damos opciones y plan." },
  { q: "¿Cuánto tarda una limpieza?", a: "Normalmente 30–45 min, según el estado de encías." },
  { q: "¿Atienden urgencias?", a: "Sí. Si hay dolor fuerte o inflamación, priorizamos tu atención." }
];

export default function FAQ() {
  return (
    <div className="space-y-4">
      {faqs.map((f) => (
        <details key={f.q} className="rounded-2xl border p-5">
          <summary className="cursor-pointer font-semibold">{f.q}</summary>
          <p className="mt-3 text-slate-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}