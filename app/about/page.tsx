import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import AboutSection from "@/components/sections/AboutSection";
import VisionMission from "@/components/sections/VisionMission";
import TimelineSection from "@/components/sections/TimelineSection";
import TeamSection from "@/components/sections/TeamSection";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali lebih dalam tentang NexaStudio — visi, misi, tim, dan perjalanan kami membantu bisnis Indonesia bertransformasi digital.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Tentang Kami"
        subtitle="Perjalanan kami membangun masa depan digital Indonesia"
        breadcrumb={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]}
      />
      <AboutSection />
      <VisionMission />
      <TimelineSection />
      <TeamSection />
    </>
  );
}
