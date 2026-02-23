import "./../styles/globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME ?? "DentaClean";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinicName} | Clínica dental moderna`,
    template: `%s | ${clinicName}`
  },
  description:
    "Clínica dental con enfoque en higiene, estética y confianza. Pide tu cita en menos de 1 minuto.",
  openGraph: {
    title: `${clinicName} | Clínica dental moderna`,
    description:
      "Odontología general, limpiezas, blanqueamiento, ortodoncia y urgencias. Pide tu cita online.",
    url: siteUrl,
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}