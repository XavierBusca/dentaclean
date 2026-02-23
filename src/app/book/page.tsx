import Section from "@/components/Section";
import AppointmentForm from "@/components/AppointmentForm";

export default function BookPage() {
  return (
    <Section
      title="Pedir cita"
      subtitle="Rellena el formulario y te confirmamos por teléfono o WhatsApp."
    >
      <AppointmentForm />
    </Section>
  );
}