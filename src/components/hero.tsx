import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative px-6 py-20 md:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative mx-auto max-w-4xl">
        {/* Main content */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            Transform Your Instagram Engagement with Slide
          </h1>

          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed text-balance">
            Slide revolutionizes how you connect with your audience on Instagram. Automate responses and boost
            engagement effortlessly, turning interactions into valuable business opportunities.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8">
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 font-semibold px-8 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="aspect-video rounded-2xl bg-gradient-to-b from-slate-400 to-slate-600 shadow-lg hover:shadow-xl transition-shadow"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
