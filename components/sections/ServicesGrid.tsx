import { Globe, Smartphone, Palette, TrendingUp, Cloud, Lightbulb, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeIn from "@/components/ui/FadeIn";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Globe,
  Smartphone,
  Palette,
  TrendingUp,
  Cloud,
  Lightbulb,
};

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            badge="Layanan Lengkap"
            title="Solusi Digital End-to-End"
            subtitle="Kami menyediakan layanan digital yang komprehensif, dari strategi hingga implementasi dan pemeliharaan."
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Globe;
            return (
              <FadeIn key={service.id} delay={i * 0.08}>
                <div className="group flex gap-6 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-lg transition-all duration-300 bg-white dark:bg-slate-900 h-full">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-sm`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-1.5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <CheckCircle size={14} className="text-brand-500 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
