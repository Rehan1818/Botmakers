const footerLinks = {
  arena: ["The Arena", "Schedule", "Rankings", "Results"],
  league: ["About", "Categories", "Disciplines", "Academy"],
  connect: ["Contact", "News", "Team", "Careers"],
}

const socials = [
  { name: "YouTube", icon: "▶" },
  { name: "Instagram", icon: "◎" },
  { name: "Facebook", icon: "f" },
  { name: "Twitter", icon: "𝕏" },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-6 py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bot-red/20 text-lg">
                🤖
              </span>
              <span className="font-display text-lg font-bold tracking-wider text-white">
                BOTLEAGUE
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bot-muted">
              India&apos;s premier robotics competition platform — building the
              next generation of engineers, innovators, and champions.
            </p>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
                {key === "arena"
                  ? "Explore"
                  : key === "league"
                    ? "League"
                    : "Connect"}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-bot-muted transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Social Media
            </h4>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-bot-card-border bg-bot-card text-sm text-white/70 transition-colors hover:border-bot-red/50 hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-bot-card-border pt-6 text-center text-xs text-bot-muted">
          © {new Date().getFullYear()} Botleague. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
