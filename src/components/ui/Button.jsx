const variants = {
  primary:
    "bg-bot-red text-white hover:bg-bot-red-hover border border-bot-red",
  outline:
    "bg-transparent text-white border border-white/80 hover:bg-white/10",
  ghost: "bg-transparent text-bot-red hover:text-white border border-transparent",
  link: "bg-transparent text-bot-red hover:text-white underline-offset-4 hover:underline border-0 px-0 py-0",
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"

  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
