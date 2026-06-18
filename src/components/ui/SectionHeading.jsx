export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  className = "",
}) {
  const alignClass =
    align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center"

  return (
    <div className={`mb-10 md:mb-14 ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-bot-red">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white md:text-3xl lg:text-4xl">
        {title}
      </h2>
    </div>
  )
}
