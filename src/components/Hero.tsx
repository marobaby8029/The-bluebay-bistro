import { ArrowDownRight, ShoppingBag } from 'lucide-react';
import { HERO_COLLAGE_IMAGES } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderPickup: () => void;
}

export function Hero({ onExploreMenu, onOrderPickup }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center bg-[#0B192C] text-[#FAF8F5] overflow-hidden pt-[72px]"
    >
      {/* Curated Dish Photo Collage Atmospheric Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 md:grid-cols-3 grid-rows-3 md:grid-rows-2 gap-1.5 opacity-55 scale-[1.02]"
      >
        {HERO_COLLAGE_IMAGES.map((photo, index) => (
          <div key={photo.src} className="relative overflow-hidden bg-[#12243D]">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              loading={index < 3 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Measured Midnight Navy Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/96 via-[#0B192C]/84 to-[#0B192C]/62"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-transparent to-[#0B192C]/70"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-7 max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#C5A059] mb-5">
            London, Ontario · Nigerian Dining &amp; Catering
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.1] tracking-tight text-[#FAF8F5] [text-wrap:balance]">
            Authentic Nigerian Flavors, Elevated for London.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#E2E8F0] max-w-xl">
            Bold West African spices, slow-simmered pepper sauces, golden flaky meatpies baked
            fresh, and generous party trays crafted to order for everyday tables and milestone
            celebrations across London, Ontario.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
            >
              <span>Explore Menu &amp; Trays</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOrderPickup}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide border border-[#FAF8F5]/45 bg-[#0B192C]/55 backdrop-blur-sm text-[#FAF8F5] rounded-sm hover:border-[#C5A059] hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Pickup</span>
            </button>
          </div>

          {/* Quiet Editorial Service Summary */}
          <div className="mt-12 pt-7 border-t border-[#FAF8F5]/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-[#C5A059] font-medium">Individual Plates</p>
              <p className="mt-1 text-[#CBD5E1] text-xs leading-relaxed">
                Fresh pastries &amp; hot plates from $5 – $35 CAD
              </p>
            </div>
            <div>
              <p className="text-[#C5A059] font-medium">Party Trays &amp; Bowls</p>
              <p className="mt-1 text-[#CBD5E1] text-xs leading-relaxed">
                Smoky Jollof, Asun &amp; Peppered Chicken trays
              </p>
            </div>
            <div>
              <p className="text-[#C5A059] font-medium">London Pickup &amp; Delivery</p>
              <p className="mt-1 text-[#CBD5E1] text-xs leading-relaxed">
                Free pickup or flat $8.00 local delivery
              </p>
            </div>
          </div>
        </div>

        {/* Framed Editorial Trio Collage Preview on Desktop */}
        <div className="hidden lg:grid lg:col-span-5 grid-cols-2 gap-3.5 items-stretch">
          <figure className="col-span-2 relative aspect-[16/10] overflow-hidden rounded-sm border border-[#C5A059]/35 shadow-2xl group">
            <ResilientImage
              src={HERO_COLLAGE_IMAGES[0].src}
              alt={HERO_COLLAGE_IMAGES[0].alt}
              loading="eager"
              fallbackLabel="Smoky Jollof & Roasted Chicken"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/40 to-transparent px-4 py-3">
              <figcaption className="text-xs font-medium tracking-wide text-[#FAF8F5]">
                {HERO_COLLAGE_IMAGES[0].caption}
              </figcaption>
            </div>
          </figure>

          <figure className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#FAF8F5]/20 shadow-xl group">
            <ResilientImage
              src={HERO_COLLAGE_IMAGES[1].src}
              alt={HERO_COLLAGE_IMAGES[1].alt}
              loading="eager"
              fallbackLabel="Asun Rice Catering Tray"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/35 to-transparent px-3.5 py-2.5">
              <figcaption className="text-[11px] font-medium text-[#FAF8F5]">
                {HERO_COLLAGE_IMAGES[1].caption}
              </figcaption>
            </div>
          </figure>

          <figure className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#FAF8F5]/20 shadow-xl group">
            <ResilientImage
              src={HERO_COLLAGE_IMAGES[2].src}
              alt={HERO_COLLAGE_IMAGES[2].alt}
              loading="eager"
              fallbackLabel="Ayamase Sauce & Rice"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/35 to-transparent px-3.5 py-2.5">
              <figcaption className="text-[11px] font-medium text-[#FAF8F5]">
                {HERO_COLLAGE_IMAGES[2].caption}
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
