import { BadgeCheck, FileCheck2, ShieldCheck } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const ITEMS = [
  { icon: BadgeCheck, text: "Official IHS approval to participate." },
  { icon: FileCheck2, text: "STEM Racing bona fide certificate." },
  { icon: ShieldCheck, text: "An officially recognised team representing IHS Dubai." },
];

export default function OfficialRecognition() {
  return (
    <Reveal delay={100} className="mt-6">
      <div className="border border-ink/10 bg-white">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 px-6 py-5 md:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70">
              Official recognition
            </p>
            <h3 className="mt-2 font-heading text-xl font-semibold uppercase leading-tight tracking-tight text-ink md:text-2xl">
              Recognised. Approved. Ready to race.
            </h3>
          </div>
          <span className="inline-flex items-center gap-2 border border-signal/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-signal-ink">
            <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
            Team record
          </span>
        </div>

        <ul className="grid gap-px bg-ink/10 sm:grid-cols-3">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.text} className="group flex items-start gap-3 bg-white p-5 md:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-signal/40 bg-signal/5 text-signal-ink transition-colors duration-300 group-hover:border-signal group-hover:bg-signal/10">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex items-start gap-2 text-sm leading-relaxed text-ink/80">
                  <span className="mt-[3px] text-signal-ink" aria-hidden="true">
                    ✓
                  </span>
                  {item.text}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}