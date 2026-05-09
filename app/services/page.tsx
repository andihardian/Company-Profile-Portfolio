import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan digital terlengkap dari NexaStudio: web development, mobile app, UI/UX design, digital marketing, cloud & DevOps, dan IT consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Layanan Kami"
        subtitle="Solusi digital komprehensif untuk setiap kebutuhan bisnis Anda"
        breadcrumb={[{ label: "Beranda", href: "/" }, { label: "Layanan" }]}
      />
      <ServicesGrid />
      <CtaSection />
    </>
  );
}
