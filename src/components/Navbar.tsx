export default function Navbar() {
  const name = process.env.NEXT_PUBLIC_CLINIC_NAME ?? "DentaClean";

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
            DC
          </span>
          <span>{name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          <a className="text-sm font-medium hover:underline" href="/services">Servicios</a>
          <a className="text-sm font-medium hover:underline" href="/contact">Contacto</a>
          <a
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            href="/book"
          >
            Pedir cita
          </a>
        </nav>

        <a
          className="md:hidden rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          href="/book"
        >
          Cita
        </a>
      </div>
    </header>
  );
}