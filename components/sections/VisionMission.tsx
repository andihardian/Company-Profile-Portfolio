import { Eye, Target } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeIn from "@/components/ui/FadeIn";

export default function VisionMission() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            badge="Visi & Misi"
            title="Arah dan Tujuan Kami"
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visi */}
          <FadeIn delay={0.1}>
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 h-full">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center mb-6">
                <Eye size={28} className="text-brand-500" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Visi
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Menjadi perusahaan teknologi digital terdepan di Asia Tenggara yang diakui atas inovasi, kualitas, dan dampak positif terhadap transformasi digital bisnis Indonesia.
              </p>
            </div>
          </FadeIn>

          {/* Misi */}
          <FadeIn delay={0.2}>
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 h-full">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center mb-6">
                <Target size={28} className="text-brand-500" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Misi
              </h3>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                {[
                  "Menghadirkan solusi teknologi berkualitas tinggi yang benar-benar berdampak pada pertumbuhan bisnis klien.",
                  "Membangun tim yang berdedikasi, terus berkembang, dan bersemangat menciptakan inovasi.",
                  "Menjalin kemitraan jangka panjang yang saling menguntungkan dengan klien dan mitra bisnis.",
                  "Berkontribusi pada ekosistem digital Indonesia yang lebih maju dan kompetitif.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
