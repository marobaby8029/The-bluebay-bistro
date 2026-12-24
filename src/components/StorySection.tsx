import { ArrowRight, CalendarClock } from 'lucide-react';
import { STORY_FEATURE_IMAGE } from '../data/menuData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ResilientImage } from './ResilientImage';

interface StorySectionProps {
  onBookCatering: () => void;
}

export function StorySection({ onBookCatering }: StorySectionProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="story"
      className="bg-[#0B192C] text-[#FAF8F5] py-20 sm:py-28 border-t border-[#C5A059]/15"
    >
      <div
        ref={ref}
        className={`reveal-base ${isVisible ? 'reveal-visible' : ''} max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch`}
      >
        {/* Left Column: Brand Story & Catering Promise */}
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A059] mb-4">
              Our London, Ontario Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#FAF8F5] [text-wrap:balance]">
              West African Hospitality, Crafted Without Shortcuts.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#CBD5E1]">
              <p>
                Born out of a passion for sharing the unmistakable warmth of Nigerian dining with
                London, Ontario, <strong className="font-semibold text-[#FAF8F5]">The Bluebay Bistro</strong>{' '}
                honors time-tested family recipes—from deeply smoky party Jollof and fragrant
                locust-bean Ayamase stew to hand-crimped, golden meatpies.
              </p>
              <p>
                Whether you are stopping in for a comforting solo plate of Yam and Egg Sauce on a
                weekday evening or hosting sixty guests with full trays of charcoal-roasted Asun
                Rice and glazed Peppered Chicken, every order receives the same unhurried kitchen
                care.
              </p>
            </div>

            {/* 24-Hour Advance Notice Promise Callout */}
            <div className="mt-8 p-6 bg-[#12243D] border border-[#C5A059]/35 rounded-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                <CalendarClock className="w-5 h-5 text-[#C5A059]" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  Catering Promise · 24-Hour Advance Notice on Large Trays
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                  To preserve authentic firewood smokiness and tender braised finishes, all Large
                  Trays and Party Bowls are prepared exclusively to order with at least 24 hours
                  advance notice.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9 pt-7 border-t border-[#FAF8F5]/12 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-[#CBD5E1]">
              Planning a birthday, wedding reception, or office lunch in London?
            </div>
            <button
              type="button"
              onClick={onBookCatering}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A059] hover:text-[#DEC184] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
            >
              <span>Request Custom Trays</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Framed Editorial Culinary Portrait */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] p-3 sm:p-4 bg-[#12243D] border border-[#C5A059]/30 rounded-sm">
            <div className="relative w-full h-full overflow-hidden rounded-sm group">
              <ResilientImage
                src={STORY_FEATURE_IMAGE.src}
                alt={STORY_FEATURE_IMAGE.alt}
                fallbackLabel="The Bluebay Bistro Kitchen"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/92 via-[#0B192C]/45 to-transparent p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A059]">
                  From Our Kitchen to Your Table
                </p>
                <p className="mt-1 font-serif text-xl text-[#FAF8F5]">
                  Smoky Jollof Rice, Spiced Roasted Chicken &amp; Caramelized Plantain
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
