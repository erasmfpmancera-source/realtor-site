// components/Contact.tsx
import { site } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section bg-cream">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left: info */}
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-3">Let's talk about your move</h2>
          <p className="section-lede">
            Buying, selling, or just curious what your place is worth? Send a
            note and you'll hear back the same day.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/45">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href={site.phoneHref}
                  className="font-serif text-xl text-navy hover:text-gold"
                >
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/45">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="font-serif text-xl text-navy hover:text-gold"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/45">
                Office
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-navy/70">
                {site.office}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: form */}
        <form
          action={site.formEndpoint}
          method="POST"
          className="rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Jordan Reyes"
                className="field"
              />
            </div>
            <div>
              <label htmlFor="phone" className="field-label">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(555) 000-0000"
                className="field"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@email.com"
              className="field"
            />
          </div>

          <div className="mt-5">
            <label htmlFor="interest" className="field-label">
              I'm interested in
            </label>
            <select id="interest" name="interest" className="field">
              <option>Buying a home</option>
              <option>Selling a home</option>
              <option>Both</option>
              <option>Just want a valuation</option>
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell me a bit about what you're looking for…"
              className="field resize-none"
            />
          </div>

          <button type="submit" className="btn btn-primary mt-7 w-full">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}