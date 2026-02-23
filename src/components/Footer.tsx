export default function Footer() {
  const name = process.env.NEXT_PUBLIC_CLINIC_NAME ?? "DentaClean";
  const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE ?? "";
  const address = process.env.NEXT_PUBLIC_CLINIC_ADDRESS ?? "";
  const hours = process.env.NEXT_PUBLIC_CLINIC_HOURS ?? "";

  return (
    <footer className="mt-12 border-t bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <div className="text-lg font-semibold">{name}</div>
          <p className="mt-2 text-sm text-slate-700">
            Clínica dental moderna: prevención, estética y confianza.
          </p>
        </div>
        <div className="text-sm text-slate-700">
          <div className="font-semibold text-slate-900">Contacto</div>
          <div className="mt-2">Tel: {phone}</div>
          <div className="mt-1">{address}</div>
        </div>
        <div className="text-sm text-slate-700">
          <div className="font-semibold text-slate-900">Horario</div>
          <div className="mt-2">{hours}</div>
          <div className="mt-3 text-xs text-slate-500">
            © {new Date().getFullYear()} {name}. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}