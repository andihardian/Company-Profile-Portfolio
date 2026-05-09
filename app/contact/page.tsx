import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi NexaStudio untuk konsultasi gratis. Kami siap membantu bisnis Anda bertransformasi digital.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Hubungi Kami"
        subtitle="Konsultasikan kebutuhan digital bisnis Anda dengan tim kami"
        breadcrumb={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
      />
      <ContactSection />
    </>
  );
}
