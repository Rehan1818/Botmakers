import SectionHeading from "./ui/SectionHeading"

const steps = [
  {
    icon: "🔧",
    title: "Build Your Team",
    description: "Form your squad and register for regional qualifiers.",
  },
  {
    icon: "🗺️",
    title: "Compete Across India",
    description: "Battle through city and regional tournaments nationwide.",
  },
  {
    icon: "🏆",
    title: "Win at Regional & National Level",
    description: "Climb rankings and earn your place on the national stage.",
  },
  {
    icon: "👥",
    title: "Join the League",
    description: "Become part of India's premier robotics ecosystem.",
  },
]

export default function PathToLeague() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="League Journey"
          title="Your Path to the League"
        />

        <div className="relative">
          <div className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="relative text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-cyan-400/60 bg-blue-950/40 text-2xl shadow-[0_0_20px_rgba(34,211,238,0.25)]">
                  {step.icon}
                </div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-bot-red">
                  Step {index + 1}
                </p>
                <h3 className="font-display text-sm font-bold uppercase text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-bot-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
