import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ServiceCards from "@/components/ServiceCards";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section
        title="Cuidado dental claro, sin sorpresas"
        subtitle="Tratamientos honestos, tecnología moderna y un equipo que te explica todo."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Diagnóstico transparente</h3>
            <p className="mt-2 text-slate-700">
              Te contamos opciones y precios desde el inicio, sin letra pequeña.
            </p>
          </div>
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Experiencia sin estrés</h3>
            <p className="mt-2 text-slate-700">
              Atención cercana, tiempos de espera bajos y enfoque en comodidad.
            </p>
          </div>
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Resultados que duran</h3>
            <p className="mt-2 text-slate-700">
              Prevención primero: cuidamos tu salud, no solo el síntoma.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Servicios principales" subtitle="Lo que más nos piden (y lo hacemos muy bien).">
        <ServiceCards />
      </Section>

      <Section title="Opiniones reales" subtitle="Confianza construida cita a cita.">
        <Testimonials />
      </Section>

      <Section title="Preguntas frecuentes" subtitle="Resolvemos dudas típicas antes de tu visita.">
        <FAQ />
      </Section>

      <section className="mt-12 rounded-3xl bg-slate-900 p-8 text-white md:p-12">
        <h2 className="text-2xl font-semibold md:text-3xl">¿Listo para mejorar tu sonrisa?</h2>
        <p className="mt-3 max-w-2xl text-white/80">
          Pide tu cita online en 60 segundos. Te confirmamos por teléfono o WhatsApp.
        </p>
        <div className="mt-6">
          <a
            href="/book"
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 shadow-sm hover:opacity-90"
          >
            Pedir cita
          </a>
        </div>
      </section>
    </>
  );
}