export default function ContactCard() {
  const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE ?? "";
  const email = process.env.NEXT_PUBLIC_CLINIC_EMAIL ?? "";
  const address = process.env.NEXT_PUBLIC_CLINIC_ADDRESS ?? "";
  const hours = process.env.NEXT_PUBLIC_CLINIC_HOURS ?? "";

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Información</h2>
        <div className="mt-3 space-y-2 text-slate-700">
          <div><span className="font-medium text-slate-900">Tel:</span> {phone}</div>
          <div><span className="font-medium text-slate-900">Email:</span> {email}</div>
          <div><span className="font-medium text-slate-900">Dirección:</span> {address}</div>
          <div><span className="font-medium text-slate-900">Horario:</span> {hours}</div>
        </div>
      </div>

      <div className="rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Reserva rápida</h2>
        <p className="mt-2 text-slate-700">
          Para pedir cita online, ve a la página de reserva.
        </p>
        <a
          className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white hover:opacity-90"
          href="/book"
        >
          Pedir cita
        </a>
      </div>
    </div>
  );
}