import SectionHeading from "./ui/SectionHeading"

const points = [
  {
    num: "01",
    title: "Structured Events",
    description:
      "Nationwide calendar of qualifiers, regionals, and finals with clear rules and formats.",
  },
  {
    num: "02",
    title: "Digital Identity",
    description:
      "Every team gets a verified profile, stats, and competition history on the platform.",
  },
  {
    num: "03",
    title: "National Ranking",
    description:
      "Performance-based rankings that track progress from local events to nationals.",
  },
  {
    num: "04",
    title: "Career Pathway",
    description:
      "Connect with mentors, sponsors, and opportunities in India's robotics ecosystem.",
  },
]

function BlueprintDiagram() {
  return (
    <div className="relative flex h-full min-h-[280px] items-center justify-center rounded-lg border border-cyan-500/20 bg-gradient-to-br from-blue-950/30 to-black p-6">
      <svg
        viewBox="0 0 320 280"
        className="h-full w-full max-w-sm text-cyan-400/80"
        aria-hidden="true"
      >
        <circle cx="160" cy="140" r="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="160" y="146" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="bold">
          AI
        </text>
        {[
          { x: 60, y: 60, label: "Events" },
          { x: 260, y: 60, label: "Ranking" },
          { x: 60, y: 220, label: "Community" },
          { x: 260, y: 220, label: "Careers" },
        ].map(({ x, y, label }) => (
          <g key={label}>
            <line x1="160" y1="140" x2={x} y2={y} stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
            <circle cx={x} cy={y} r="24" fill="none" stroke="currentColor" strokeWidth="1" />
            <text x={x} y={y + 4} textAnchor="middle" fill="currentColor" fontSize="9">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function WhatIsBotleague() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="What is Botleague?" align="left" />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            {points.map((point) => (
              <div key={point.num} className="flex gap-4">
                <span className="font-display text-2xl font-bold text-bot-red/80">
                  {point.num}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-bot-muted">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <BlueprintDiagram />
        </div>
      </div>
    </section>
  )
}
