import SectionTitle from "@/components/ui/SectionTitle";
import FadeIn from "@/components/ui/FadeIn";
import { timeline } from "@/lib/data";

export default function TimelineSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            badge="Perjalanan Kami"
            title="Milestone NexaStudio"
            subtitle="Dari sebuah gagasan kecil menjadi perusahaan teknologi yang dipercaya ratusan klien."
          />
        </FadeIn>

        <div className="mt-16 relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.1}>
                <div className={`flex flex-col md:flex-row gap-6 md:gap-0 items-start md:items-center ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <div className="inline-block bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 text-sm font-bold px-3 py-1 rounded-full mb-3">
                      {item.year}
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Dot */}
                  <div className="hidden md:flex flex-shrink-0 w-4 h-4 rounded-full bg-brand-500 border-4 border-white dark:border-slate-950 shadow-md z-10 relative" />

                  {/* Empty spacer for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
