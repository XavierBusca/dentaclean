const services = [
  {
    title: "Limpieza dental",
    desc: "Elimina sarro y mejora encías. Prevención real.",
    price: "Desde 45€",
    long:
      "Limpieza profesional con enfoque en encías. Recomendación de rutina y hábitos para mantener resultados."
  },
  {
    title: "Blanqueamiento",
    desc: "Aclara tu sonrisa con seguridad.",
    price: "Desde 120€",
    long:
      "Opciones en clínica y en casa. Evaluamos sensibilidad y te guiamos para resultados naturales."
  },
  {
    title: "Ortodoncia",
    desc: "Brackets o alineadores según tu caso.",
    price: "Desde 35€/mes",
    long:
      "Estudio completo y planificación. Seguimiento cercano para que avances sin sorpresas."
  },
  {
    title: "Empastes",
    desc: "Tratamientos conservadores y estéticos.",
    price: "Desde 55€",
    long:
      "Materiales de calidad y acabado natural. Priorizamos salvar tu diente."
  },
  {
    title: "Endodoncia",
    desc: "Alivio de dolor y recuperación.",
    price: "Desde 180€",
    long:
      "Tratamiento de conductos con enfoque en comodidad y reducción de molestias."
  },
  {
    title: "Urgencias",
    desc: "Dolor, fracturas, inflamación.",
    price: "Atención prioritaria",
    long:
      "Triage rápido y solución. Si necesitas derivación, te lo decimos con claridad."
  }
];

export default function ServiceCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {services.map((s) => (
        <article key={s.title} className="rounded-2xl border p-6 shadow-sm">
          <h3 className="text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-slate-700">{detailed ? s.long : s.desc}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">{s.price}</span>
            <a className="text-sm font-semibold underline" href="/book">
              Pedir cita
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}