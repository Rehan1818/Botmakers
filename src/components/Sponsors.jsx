import SectionHeading from "./ui/SectionHeading"

const sponsors = [
  "IIT Delhi",
  "IIT Bombay",
  "IIT Madras",
  "IIT Kanpur",
  "IIT Kharagpur",
  "IIT Roorkee",
  "TechCorp",
  "RoboWorks",
  "FutureLabs",
  "Innovate India",
  "STEM Foundation",
  "NextGen Robotics",
]

export default function Sponsors() {
  return (
    <section className="border-y border-bot-card-border bg-black px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Sponsors" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {sponsors.map((name) => (
            <div
              key={name}
              className="flex h-20 items-center justify-center rounded border border-bot-card-border bg-bot-card/50 px-3 text-center"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-white/50">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
