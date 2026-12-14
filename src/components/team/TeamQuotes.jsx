import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";

const QUOTES = [
  {
    name: "Aarav",
    quote: "If you find yourself in a fair fight you didn't plan your mission properly",
  },
  {
    name: "Aayan",
    quote: "If you no longer go for a gap that exists, you're no longer a racing driver",
  },
  {
    name: "Andrew",
    quote: "I forgot what i was supposed to say💔",
  },
];

export default function TeamQuotes() {
  return (
    <section className="border-y border-ink/10 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal>
          <SectionLabel>Voices / 02</SectionLabel>
          <h2 className="mt-6 max-w-2xl font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
            Straight from the team
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px bg-ink/10 md:grid-cols-3">
          {QUOTES.map((item, index) => (
            <Reveal
              key={item.name}
              delay={index * 60}
              className="flex flex-col justify-between bg-white p-7 md:p-9"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-heading text-[3.5rem] leading-[0.7] text-brand opacity-30"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-4 font-heading text-lg font-medium leading-snug tracking-tight text-ink md:text-xl">
                  {item.quote}
                </blockquote>
              </div>
              <footer className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-4">
                <span className="h-1.5 w-1.5 bg-brand" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink/80">
                  {item.name}
                </span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}