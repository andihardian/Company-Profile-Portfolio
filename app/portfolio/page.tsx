import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PortfolioSection from "@/components/sections/PortfolioSection";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Lihat koleksi proyek terbaik NexaStudio — dari web development, mobile app, hingga UI/UX design untuk berbagai industri.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portofolio"
        subtitle="Karya terbaik kami untuk klien dari berbagai industri"
        breadcrumb={[{ label: "Beranda", href: "/" }, { label: "Portofolio" }]}
      />
      <PortfolioSection />
    </>
  );
}
