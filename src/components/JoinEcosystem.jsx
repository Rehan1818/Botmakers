import Button from "./ui/Button"
import SectionHeading from "./ui/SectionHeading"

const roles = [
  {
    title: "Become an Arena",
    description: "Host regional events and join our nationwide venue network.",
  },
  {
    title: "Volunteer",
    description: "Support events as a referee, mentor, or operations crew member.",
  },
  {
    title: "Community Member",
    description: "Stay updated on events, rankings, and the latest in robotics.",
  },
]

function SignupForm({ title, description }) {
  return (
    <article className="rounded-lg border border-bot-card-border bg-bot-card p-6">
      <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
        {title}
      </h3>
      <p className="mt-2 text-xs text-bot-muted">{description}</p>

      <form className="mt-5 space-y-3" onSubmit={(e) => e.preventDefault()}>
        {["Name", "Location", "Email"].map((label) => (
          <div key={label}>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-bot-muted">
              {label}
            </label>
            <input
              type={label === "Email" ? "email" : "text"}
              placeholder={`Enter your ${label.toLowerCase()}`}
              className="w-full rounded border border-bot-card-border bg-black/50 px-3 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-bot-red/60"
            />
          </div>
        ))}
        <Button className="mt-2 w-full py-2.5 text-[11px]">Sign Up</Button>
      </form>
    </article>
  )
}

export default function JoinEcosystem() {
  return (
    <section className="bg-black px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Join the Ecosystem" />

        <div className="grid gap-6 md:grid-cols-3">
          {roles.map((role) => (
            <SignupForm key={role.title} {...role} />
          ))}
        </div>
      </div>
    </section>
  )
}
