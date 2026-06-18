import Button from "./ui/Button"

const navLinks = ["The Arena", "What's on", "The Academy", "The Hub"]

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bot-red/20 text-lg">
            🤖
          </span>
          <span className="font-display text-lg font-bold tracking-wider text-white">
            BOTLEAGUE
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden text-sm font-medium text-white/80 transition-colors hover:text-white sm:inline"
          >
            Login
          </a>
          <Button className="px-4 py-2 text-[11px]">Register Now</Button>
        </div>
      </div>
    </header>
  )
}