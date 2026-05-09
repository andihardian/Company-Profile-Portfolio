import Image from "next/image";
import { Linkedin, Twitter, Github } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeIn from "@/components/ui/FadeIn";
import { team } from "@/lib/data";

export default function TeamSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            badge="Tim Kami"
            title="Bertemu dengan Para Expert"
            subtitle="Tim multidisiplin yang bersemangat membantu bisnis Anda tumbuh di era digital."
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <FadeIn key={member.name} delay={i * 0.1}>
              <div className="group text-center p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
                <div className="relative inline-block mb-4">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={80}
                    height={80}
                    className="rounded-full mx-auto"
                  />
                  <div className="absolute inset-0 rounded-full ring-2 ring-brand-500/0 group-hover:ring-brand-500/50 transition-all duration-300" />
                </div>

                <h3 className="font-display font-bold text-slate-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-xs text-brand-500 font-medium mb-3">{member.role}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* Social links */}
                <div className="flex items-center justify-center gap-2">
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-brand-100 dark:hover:bg-brand-900/50 flex items-center justify-center text-slate-500 hover:text-brand-500 transition-colors"
                    >
                      <Linkedin size={13} />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-brand-100 dark:hover:bg-brand-900/50 flex items-center justify-center text-slate-500 hover:text-brand-500 transition-colors"
                    >
                      <Twitter size={13} />
                    </a>
                  )}
                  {member.social.github && (
                    <a
                      href={member.social.github}
                      className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-brand-100 dark:hover:bg-brand-900/50 flex items-center justify-center text-slate-500 hover:text-brand-500 transition-colors"
                    >
                      <Github size={13} />
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
