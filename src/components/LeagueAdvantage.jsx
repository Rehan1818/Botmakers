import SectionHeading from "./ui/SectionHeading"

const benefits = [
  {
    icon: "🏅",
    title: "National Recognition",
    description: "Earn verified rankings and visibility across India's robotics community.",
  },
  {
    icon: "⚖️",
    title: "Fair Judging",
    description: "Transparent scoring, certified referees, and standardized rulebooks.",
  },
  {
    icon: "💼",
    title: "Career Ops",
    description: "Access internships, sponsorships, and industry connections through the league.",
  },
  {
    icon: "⚡",
    title: "High-Energy Eco",
    description: "Join a vibrant community of builders, mentors, and arena partners.",
  },
]

const leaderboard = [
  { rank: 1, name: "Steel Minds", score: 2840, avatar: "SM" },
  { rank: 2, name: "Robo Knights", score: 2715, avatar: "RK" },
  { rank: 3, name: "Circuit Breakers", score: 2590, avatar: "CB" },
  { rank: 4, name: "Neural Forge", score: 2480, avatar: "NF" },
  { rank: 5, name: "Byte Force", score: 2365, avatar: "BF" },
]

export default function LeagueAdvantage() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Why Register?" title="The League Advantage" />

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <ul className="space-y-6">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bot-red/15 text-lg">
                  {benefit.icon}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-sm text-bot-muted">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="relative overflow-hidden rounded-lg border border-cyan-500/20 bg-gradient-to-br from-blue-950/40 via-bot-card to-black p-6">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(34,211,238,0.15) 19px, rgba(34,211,238,0.15) 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(34,211,238,0.15) 19px, rgba(34,211,238,0.15) 20px)",
              }}
            />
            <h3 className="relative mb-4 font-display text-lg font-bold uppercase tracking-widest text-cyan-400">
              Leaderboard
            </h3>
            <ul className="relative space-y-2">
              {leaderboard.map((entry) => (
                <li
                  key={entry.name}
                  className="flex items-center gap-3 rounded border border-bot-card-border bg-black/60 px-3 py-2.5"
                >
                  <span className="w-6 font-display text-sm font-bold text-bot-red">
                    #{entry.rank}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bot-red/20 text-[10px] font-bold text-white">
                    {entry.avatar}
                  </span>
                  <span className="flex-1 text-sm font-medium text-white">
                    {entry.name}
                  </span>
                  <span className="font-display text-sm font-bold text-cyan-400">
                    {entry.score.toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
