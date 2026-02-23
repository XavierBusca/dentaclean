const items = [
  { name: "Laura M.", text: "Me explicaron todo súper claro. Cero dolor y trato excelente." },
  { name: "David R.", text: "La limpieza fue rápida y profesional. Volveré sin duda." },
  { name: "Sara P.", text: "El blanqueamiento quedó natural. Muy buena experiencia." }
];

export default function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((t) => (
        <figure key={t.name} className="rounded-2xl border p-6 shadow-sm">
          <blockquote className="text-slate-700">“{t.text}”</blockquote>
          <figcaption className="mt-4 text-sm font-semibold">{t.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}