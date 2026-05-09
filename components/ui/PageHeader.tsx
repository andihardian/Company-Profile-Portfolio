import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: BreadcrumbItem[];
}

export default function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="pt-28 pb-16 bg-gradient-to-br from-slate-50 to-brand-50/30 dark:from-slate-900 dark:to-brand-950/20 border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb */}
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="flex items-center justify-center gap-1 text-sm text-slate-500 dark:text-slate-400 mb-4">
            {breadcrumb.map((item, i) => (
              <span key={i} className="flex items-center gap-1">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-brand-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-brand-500 font-medium">{item.label}</span>
                )}
                {i < breadcrumb.length - 1 && <ChevronRight size={14} />}
              </span>
            ))}
          </div>
        )}
        <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
