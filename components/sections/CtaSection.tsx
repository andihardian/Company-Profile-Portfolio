import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/data";

export default function CtaSection() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=Halo%20NexaStudio%2C%20saya%20ingin%20konsultasi%20tentang%20proyek%20digital%20saya.`;

  return (
    <section className="py-24 bg-gradient-to-br from-brand-600 to-brand-800 dark:from-brand-800 dark:to-brand-950 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-32 -translate-y-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-16 translate-y-16" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Siap Memulai Proyek Digital Anda?
          </h2>
          <p className="text-brand-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Konsultasikan kebutuhan bisnis Anda dengan tim expert kami secara gratis. Kami siap membantu mewujudkan visi digital Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-50 text-brand-700 font-semibold px-8 py-4 rounded-full transition-all hover:shadow-lg group"
            >
              Konsultasi Gratis
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-lg"
            >
              <MessageCircle size={18} />
              Chat WhatsApp
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
