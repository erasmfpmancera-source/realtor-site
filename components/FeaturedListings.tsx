// components/FeaturedListings.tsx
import { listings, type Listing } from "@/lib/data";

export default function FeaturedListings() {
  return (
    <section id="listings" className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="section-title mt-3">Homes on the market</h2>
            <p className="section-lede">
              A hand-picked selection of current listings. Ask for the full
              off-market list.
            </p>
          </div>
          <a href="#contact" className="btn btn-outline self-start sm:self-auto">
            Request Full List
          </a>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="card group">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <img
          src={listing.image}
          alt={listing.address}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {listing.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-navy">
            {listing.tag}
          </span>
        )}
        <span className="absolute bottom-3 right-3 rounded-full bg-navy/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {listing.price}
        </span>
      </div>

      <div className="p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
          {listing.neighborhood}
        </p>
        <h3 className="mt-2 font-serif text-lg text-navy">{listing.address}</h3>

        <div className="mt-4 flex items-center gap-5 border-t border-black/5 pt-4 text-sm text-navy/55">
          <span>
            <strong className="font-semibold text-navy">{listing.beds}</strong> bd
          </span>
          <span>
            <strong className="font-semibold text-navy">{listing.baths}</strong> ba
          </span>
          <span>
            <strong className="font-semibold text-navy">
              {listing.sqft.toLocaleString()}
            </strong>{" "}
            sqft
          </span>
        </div>
      </div>
    </article>
  );
}