import { CheckCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeIn from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/data";

const highlights = [
  "Tim berpengalaman 8+ tahun di industri teknologi",
  "Lebih dari 150 proyek berhasil diselesaikan",
  "Metodologi agile yang terbukti efektif",
  "Menggunakan teknologi terkini dan terbaik",
  "Dukungan purna jual dan maintenance",
  "Komunikasi transparan di setiap tahap proyek",
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left visual */}
          <FadeIn direction="left">
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-950/40 dark:to-brand-900/20 flex items-center justify-center border border-brand-200/50 dark:border-brand-800/50">
                {/* Abstract illustration */}
                <div className="w-3/4 h-3/4 relative">
                  <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-brand-200 dark:bg-brand-800/50 rounded-2xl" />
                  <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-brand-400 dark:bg-brand-600 rounded-2xl" />
                  <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 bg-brand-600 dark:bg-brand-400 rounded-2xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-7xl font-bold text-brand-600 dark:text-brand-300 opacity-20">
                      NS
                    </span>
                  </div>
                </div>
              </div>
              {/* Badge overlay */}
              <div className="absolute -bottom-6 -right-6 bg-brand-500 text-white rounded-2xl px-6 py-4 shadow-xl shadow-brand-500/20">
                <div className="font-display text-3xl font-bold">8+</div>
                <div className="text-xs text-brand-100">Tahun Pengalaman</div>
              </div>
            </div>
          </FadeIn>

          {/* Right content */}
          <FadeIn direction="right">
            <SectionTitle
              badge="Tentang Kami"
              title="Siapa NexaStudio?"
              subtitle={siteConfig.description}
              center={false}
            />

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <CheckCircle size={16} className="text-brand-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
