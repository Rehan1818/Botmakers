import SectionHeading from "./ui/SectionHeading"

const disciplines = [
  {
    title: "Robo Race",
    image:
      "https://images.unsplash.com/photo-1535378919642-7bbd63c08d10?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Line Follower",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "RC Racing",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Pro Drone Racing & Autonomous",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Robo Hockey",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Robo War",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80",
  },
]

export default function CompetitionDisciplines() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Sports" title="Competition Disciplines" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((discipline) => (
            <article
              key={discipline.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-bot-card-border"
            >
              <img
                src={discipline.image}
                alt={discipline.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 bg-black/80 px-4 py-3 backdrop-blur-sm">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                  {discipline.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
