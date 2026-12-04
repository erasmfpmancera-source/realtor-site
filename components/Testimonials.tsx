// components/Testimonials.tsx
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section bg-navy">
      <div className="container-x">
        <div className="max-w-xl">
          <p className="eyebrow">Reviews</p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.1] text-white sm:text-4xl md:text-5xl">
            What clients say
          </h2>
          <p className="mt-4 leading-relaxed text-white/60">
            A few words from people who've been through it already.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-card border border-white/10 bg-white/[0.04] p-7"
            >
              <span className="font-serif text-4xl leading-none text-gold">
                &ldquo;
              </span>
              <blockquote className="mt-3 text-sm leading-relaxed text-white/85">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-white/45">
                  {t.detail}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}