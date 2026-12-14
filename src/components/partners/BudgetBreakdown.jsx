import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";

const ITEMS = [
  {
    category: "Car Development & Manufacturing",
    description: "Materials, components, fabrication and assembly of the competition vehicle",
    amount: 1750,
    percent: 35,
    color: "#FF6900",
  },
  {
    category: "Pit Display & Presentation",
    description: "Pit board, banners, printed collateral and on-site team presentation",
    amount: 1000,
    percent: 20,
    color: "#00D844",
  },
  {
    category: "Travel & Competition Costs",
    description: "Transport, entry fees and logistics for attending competition events",
    amount: 750,
    percent: 15,
    color: "#F4F2EB",
  },
  {
    category: "Branding, Media & Marketing",
    description: "Social content, photography, digital assets and brand communications",
    amount: 750,
    percent: 15,
    color: "#B8470A",
  },
  {
    category: "Team Apparel & Merchandise",
    description: "Team uniforms, race-day apparel and branded merchandise",
    amount: 500,
    percent: 10,
    color: "#007A3D",
  },
  {
    category: "Contingency & Miscellaneous",
    description: "Reserve allocation for unexpected costs and operational overheads",
    amount: 250,
    percent: 5,
    color: "#8A9AA5",
  },
];

const TOTAL = ITEMS.reduce((sum, item) => sum + item.amount, 0);

const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Formatted by hand so the server and the browser always produce the same text.
const formatAED = (value) => `AED ${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export default function BudgetBreakdown() {
  let running = 0;
  const segments = ITEMS.map((item) => {
    const length = (item.percent / 100) * CIRCUMFERENCE;
    const segment = { ...item, dash: `${length} ${CIRCUMFERENCE - length}`, offset: -running };
    running += length;
    return segment;
  });

  return (
    <section className="border-y border-white/10 bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal>
          <SectionLabel tone="dark">Transparency / 03</SectionLabel>
          <h2 className="mt-6 font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
            Budget Breakdown
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Your investment directly fuels every aspect of our campaign, from engineering and
            manufacturing our competition car to presenting our team on the national stage.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-[240px] max-w-full md:w-[280px]">
              <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
                <circle
                  cx="90"
                  cy="90"
                  r={RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="18"
                />
                {segments.map((segment) => (
                  <circle
                    key={segment.category}
                    cx="90"
                    cy="90"
                    r={RADIUS}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="18"
                    strokeDasharray={segment.dash}
                    strokeDashoffset={segment.offset}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/55">
                  Total programme budget
                </span>
                <span className="mt-1 font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                  {formatAED(TOTAL)}
                </span>
                <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-signal">
                  100% allocated
                </span>
              </div>
            </div>
          </Reveal>

          <div className="space-y-5 lg:col-span-7">
            {ITEMS.map((item, index) => (
              <Reveal key={item.category} delay={index * 40}>
                <div className="group">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 shrink-0"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span className="font-heading text-sm font-semibold uppercase tracking-tight">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3 font-mono text-[11px] tracking-[0.08em]">
                      <span className="text-white/85">{formatAED(item.amount)}</span>
                      <span className="text-white/50">{item.percent}%</span>
                    </div>
                  </div>
                  <p className="mt-1.5 pl-[18px] text-xs leading-relaxed text-white/55">
                    {item.description}
                  </p>
                  <span className="mt-2.5 block h-1.5 w-full bg-white/10">
                    <span
                      className="block h-full transition-all duration-500 group-hover:brightness-110"
                      style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                    />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={80} className="mt-14">
          <div className="overflow-x-auto border border-white/10">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Programme budget allocation for the 2026 season</caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    Category
                  </th>
                  <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    Estimated cost
                  </th>
                  <th className="px-4 py-3 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    Budget
                  </th>
                </tr>
              </thead>
              <tbody>
                {ITEMS.map((item) => (
                  <tr key={item.category} className="border-b border-white/5">
                    <td className="px-4 py-3 text-sm text-white/80">
                      <span className="block font-medium text-white">{item.category}</span>
                      <span className="mt-0.5 block text-xs text-white/50">{item.description}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px] text-white/80">
                      {formatAED(item.amount)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-[11px] text-white/60">
                      {item.percent}%
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="px-4 py-4 font-heading text-sm font-semibold uppercase tracking-tight">
                    Total programme budget
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-[12px] text-brand">
                    {formatAED(TOTAL)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-[12px] text-brand">
                    100%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}