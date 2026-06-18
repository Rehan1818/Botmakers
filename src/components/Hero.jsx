import Button from "./ui/Button"

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.45) 60%, #000 100%), url('src/assets/bg.png')",
          backgroundPosition: "right center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-transparent to-blue-900/10" />

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-32 lg:px-8 lg:pb-24">
        <h1 className="max-w-3xl font-display text-4xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-5xl lg:text-6xl">
          India&apos;s Ultimate Robotics Arena
        </h1>
        <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
          Build. Compete. Win. The National Competition for Robotics Arena.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button>Register Now</Button>
          <Button variant="outline">View Schedule</Button>
        </div>
      </div>
    </section>
  )
}