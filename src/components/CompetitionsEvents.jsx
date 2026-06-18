import Button from "./ui/Button"
import SectionHeading from "./ui/SectionHeading"

const bracketTeams = [
  ["Team Alpha", "Team Beta"],
  ["Team Gamma", "Team Delta"],
  ["Team Epsilon", "Team Zeta"],
]

const upcomingEvents = [
  {
    city: "Mumbai",
    date: "Mar 15, 2026",
    location: "NSCI Dome",
    category: "Junior Innovators",
  },
  {
    city: "Delhi",
    date: "Apr 02, 2026",
    location: "Thyagaraj Stadium",
    category: "Young Engineers",
  },
]

const pastResults = [
  { event: "Bangalore Regionals 2025", winner: "Robo Knights" },
  { event: "Bangalore Regionals 2024", winner: "Steel Minds" },
  { event: "Bangalore Regionals 2023", winner: "Circuit Breakers" },
]

function Card({ title, badge, children, className = "" }) {
  return (
    <div
      className={`rounded-lg border border-bot-card-border bg-bot-card p-5 md:p-6 ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
          {title}
        </h3>
        {badge}
      </div>
      {children}
    </div>
  )
}

export default function CompetitionsEvents() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Competitions & Events" />

        <div className="grid gap-6 lg:grid-cols-3">
          <Card
            title="Live Now"
            badge={
              <span className="rounded bg-bot-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Live
              </span>
            }
          >
            <p className="mb-4 text-sm font-semibold text-white">
              Bangalore Regionals
            </p>
            <div className="space-y-3">
              {bracketTeams.map(([a, b], i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <div className="flex-1 rounded border border-bot-card-border bg-black/50 px-3 py-2 text-white/90">
                    {a}
                  </div>
                  <span className="text-bot-red">vs</span>
                  <div className="flex-1 rounded border border-bot-card-border bg-black/50 px-3 py-2 text-white/90">
                    {b}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-center">
              <div className="rounded border border-bot-red/50 bg-bot-red/10 px-4 py-2 text-xs font-semibold text-bot-red">
                Finals — Live
              </div>
            </div>
          </Card>

          <Card title="Upcoming">
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.city}
                  className="rounded border border-bot-card-border bg-black/40 p-4"
                >
                  <p className="font-display text-sm font-bold text-white">
                    {event.city}
                  </p>
                  <dl className="mt-2 space-y-1 text-xs text-bot-muted">
                    <div className="flex justify-between">
                      <dt>Date</dt>
                      <dd className="text-white/80">{event.date}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Location</dt>
                      <dd className="text-white/80">{event.location}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Category</dt>
                      <dd className="text-white/80">{event.category}</dd>
                    </div>
                  </dl>
                  <Button className="mt-3 w-full py-2 text-[10px]">
                    Register
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Past Results">
            <ul className="space-y-3">
              {pastResults.map((result) => (
                <li
                  key={result.event}
                  className="flex items-center justify-between gap-3 border-b border-bot-card-border pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-white">
                      {result.event}
                    </p>
                    <p className="text-xs text-bot-muted">
                      Winner: {result.winner}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 text-xs font-semibold uppercase text-bot-red hover:text-white"
                  >
                    Learn More
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
