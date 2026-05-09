import { Zap, Shield, Headphones, TrendingUp } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeIn from "@/components/ui/FadeIn";
import { features } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Zap,
  Shield,
  HeadphonesIcon: Headphones,
  TrendingUp,
};

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            badge="Mengapa Kami"
            title="Keunggulan yang Membedakan Kami"
            subtitle="Kami tidak hanya membangun produk digital — kami menciptakan solusi yang mendorong pertumbuhan bisnis nyata."
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon] ?? Zap;
            return (
              <FadeIn key={feature.title} delay={i * 0.1}>
                <div className="group p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300 bg-white dark:bg-slate-900 h-full">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center mb-4 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/50 transition-colors">
                    <Icon size={22} className="text-brand-500" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
