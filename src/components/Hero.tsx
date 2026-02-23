export default function Hero() {
  const name = process.env.NEXT_PUBLIC_CLINIC_NAME ?? "DentaClean";
  const whatsapp = process.env.NEXT_PUBLIC_CLINIC_WHATSAPP ?? "";

  return (
    <section className="rounded-3xl border bg-gradient-to-b from-slate-50 to-white p-8 shadow-sm md:p-12">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
            Sonrisas limpias. <span className="text-slate-500">Cuidado dental</span> con calma.
          </h1>
          <p className="mt-4 max-w-xl text-slate-700 md:text-lg">
            En {name} combinamos atención cercana y tecnología moderna para que tu visita sea fácil,
            clara y sin estrés.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="/book"
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:opacity-90"
            >
              Pedir cita online
            </a>
            <a
              href={whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : "/contact"}
              className="inline-flex items-center justify-center rounded-xl border px-5 py-3 font-semibold hover:bg-slate-50"
              aria-label="Contactar por WhatsApp"
            >
              WhatsApp
            </a>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-2xl border bg-white p-4">
              <div className="font-semibold">+10</div>
              <div className="text-slate-600">años de experiencia</div>
            </div>
            <div className="rounded-2xl border bg-white p-4">
              <div className="font-semibold">60s</div>
              <div className="text-slate-600">para pedir cita</div>
            </div>
            <div className="rounded-2xl border bg-white p-4">
              <div className="font-semibold">4.8/5</div>
              <div className="text-slate-600">satisfacción</div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-900 p-5 text-white">
              <div className="text-sm text-white/80">Primera visita</div>
              <div className="mt-1 text-xl font-semibold">Valoración + plan claro</div>
              <div className="mt-2 text-sm text-white/80">
                Te explicamos opciones y presupuesto antes de empezar.
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border p-4">
                <div className="font-semibold">Higiene</div>
                <div className="mt-1 text-sm text-slate-600">Limpiezas profesionales</div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="font-semibold">Estética</div>
                <div className="mt-1 text-sm text-slate-600">Blanqueamiento, carillas</div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="font-semibold">Ortodoncia</div>
                <div className="mt-1 text-sm text-slate-600">Brackets y alineadores</div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="font-semibold">Urgencias</div>
                <div className="mt-1 text-sm text-slate-600">Atención prioritaria</div>
              </div>
            </div>
            <a
              href="/services"
              className="block rounded-xl border px-4 py-3 text-center font-semibold hover:bg-slate-50"
            >
              Ver todos los servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}