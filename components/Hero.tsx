// components/Hero.tsx
import { heroStats, site } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[88vh] items-center overflow-hidden">
      {/* Background photo */}
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
        alt="Coastal home exterior"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark gradient for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/25" />

      <div className="container-x relative z-10 pt-32 pb-20">
        <p className="eyebrow">{site.serviceArea} · Luxury & Coastal Homes</p>

        <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Find the home that{" "}
          <span className="italic text-gold">feels like you</span>.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          {site.tagline} Boutique representation, honest advice, and a
          negotiator who actually picks up the phone.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#listings" className="btn btn-gold">
            Browse Listings
          </a>
          <a href="#contact" className="btn btn-light">
            Book a Call
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/15 pt-8">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-2xl text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}