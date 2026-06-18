import SectionHeading from "./ui/SectionHeading"

const categories = [
  {
    icon: "⚡",
    iconColor: "text-yellow-400",
    title: "Mini Makers",
    description:
      "Entry-level robotics for young builders discovering the fundamentals of design and code.",
  },
  {
    icon: "💡",
    iconColor: "text-yellow-400",
    title: "Junior Innovators",
    description:
      "Creative problem-solvers tackling themed challenges with guided mentorship and teamwork.",
  },
  {
    icon: "⚙️",
    iconColor: "text-yellow-400",
    title: "Young Engineers",
    description:
      "Advanced builders competing in multi-discipline events with engineering rigor.",
  },
  {
    icon: "🧠",
    iconColor: "text-yellow-400",
    title: "Robo Minds",
    description:
      "Elite tier for autonomous systems, AI integration, and high-stakes national finals.",
  },
]

export default function Categories() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Categories" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <article
              key={cat.title}
              className="flex flex-col rounded-lg border border-bot-card-border bg-bot-card p-6 transition-colors hover:border-bot-red/40"
            >
              <span className={`mb-4 text-3xl ${cat.iconColor}`}>{cat.icon}</span>
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
                {cat.title}
              </h3>
              <p className="mt-3 flex-1 text-xs leading-relaxed text-bot-muted">
                {cat.description}
              </p>
              <button
                type="button"
                className="mt-5 text-left text-xs font-bold uppercase tracking-wider text-bot-red hover:text-white"
              >
                Learn More →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
