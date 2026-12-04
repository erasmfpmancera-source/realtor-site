// components/About.tsx
import { aboutHighlights, site } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section bg-sand/60">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Photo */}
        <div className="relative">
          <div className="overflow-hidden rounded-card">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
              alt={site.agentName}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          {/* Gold accent block */}
          <div className="absolute -bottom-6 -right-4 hidden rounded-card bg-gold px-6 py-5 text-ink shadow-lg sm:block">
            <p className="font-serif text-2xl leading-none">12</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
              Years in
              <br />
              San Diego
            </p>
          </div>
        </div>

        {/* Copy */}
        <div>
          <p className="eyebrow">About</p>
          <h2 className="section-title mt-3">
            Local knowledge.
            <br />
            Zero pressure.
          </h2>

          <p className="mt-6 leading-relaxed text-navy/70">
            I'm {site.agentName}, and I've spent the last twelve years helping
            buyers and sellers across {site.serviceArea} make moves they don't
            regret. My job isn't to sell you a house — it's to make sure the one
            you buy is the right one.
          </p>
          <p className="mt-4 leading-relaxed text-navy/70">
            Whether you're relocating, upsizing, or selling a home you've had for
            thirty years, you'll get straight answers, real numbers, and a
            person who answers the phone.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {aboutHighlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-navy/75">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">
              Get in Touch
            </a>
            <a href={site.phoneHref} className="btn btn-outline">
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}