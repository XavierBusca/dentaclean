import Section from "@/components/Section";
import ContactCard from "@/components/ContactCard";

export default function ContactPage() {
  return (
    <Section title="Contacto" subtitle="Estamos aquí para ayudarte.">
      <ContactCard />
      <div className="mt-8 rounded-2xl border p-6">
        <h3 className="text-lg font-semibold">Urgencias dentales</h3>
        <p className="mt-2 text-slate-700">
          Si tienes dolor intenso, inflamación o sangrado, llámanos y buscamos hueco lo antes posible.
        </p>
      </div>
    </Section>
  );
}