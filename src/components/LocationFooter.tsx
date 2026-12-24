import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { OPERATING_HOURS } from '../data/menuData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function LocationFooter() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <footer
      id="location"
      className="bg-[#0B192C] text-[#FAF8F5] border-t border-[#C5A059]/20"
    >
      <div
        ref={ref}
        className={`reveal-base ${isVisible ? 'reveal-visible' : ''} max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Location Details & Operating Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A059] mb-3">
                Visit or Order in London, Ontario
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F5]">
                Location &amp; Hours
              </h2>

              <div className="mt-8 space-y-5 text-sm text-[#CBD5E1]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-[#FAF8F5]">The Bluebay Bistro</p>
                    <p className="mt-0.5">1572 Dylan Street, London, Ontario</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Serving Downtown London, Old North, Masonville &amp; surrounding neighborhoods
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-[#FAF8F5]">Phone &amp; Catering Desk</p>
                    <a
                      href="tel:+12265825624"
                      className="mt-0.5 inline-block tabular-nums hover:text-[#C5A059] transition-colors"
                    >
                      +1 (226) 582-5624
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div className="w-full">
                    <p className="font-semibold text-[#FAF8F5] mb-2.5">Operating Hours</p>
                    <dl className="space-y-2 border-t border-[#FAF8F5]/12 pt-3">
                      {OPERATING_HOURS.map((row) => (
                        <div
                          key={row.day}
                          className="flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                        >
                          <dt className="text-[#CBD5E1]">{row.day}</dt>
                          <dd className="text-[#FAF8F5] font-medium tabular-nums text-right">
                            {row.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-10 pt-6 border-t border-[#FAF8F5]/12 flex flex-wrap items-center gap-5 text-sm">
              <a
                href="https://www.instagram.com/The_bluebay_bistro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#CBD5E1] hover:text-[#C5A059] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@The_bluebay_bistro</span>
              </a>
              <a
                href="#catering"
                className="inline-flex items-center gap-2 text-[#CBD5E1] hover:text-[#C5A059] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>hello@thebluebaybistro.ca</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stylized Architectural London, ON Map Placeholder */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] bg-[#12243D] border border-[#C5A059]/30 rounded-sm overflow-hidden flex flex-col justify-between">
              {/* Custom Editorial SVG Map of London, Ontario */}
              <svg
                viewBox="0 0 720 420"
                className="absolute inset-0 w-full h-full object-cover"
                aria-hidden="true"
              >
                <rect width="720" height="420" fill="#0F2036" />

                {/* Subtle City Block Grid */}
                <g stroke="#1E3554" strokeWidth="1">
                  <line x1="0" y1="70" x2="720" y2="70" />
                  <line x1="0" y1="140" x2="720" y2="140" />
                  <line x1="0" y1="210" x2="720" y2="210" />
                  <line x1="0" y1="280" x2="720" y2="280" />
                  <line x1="0" y1="350" x2="720" y2="350" />
                  <line x1="110" y1="0" x2="110" y2="420" />
                  <line x1="220" y1="0" x2="220" y2="420" />
                  <line x1="330" y1="0" x2="330" y2="420" />
                  <line x1="440" y1="0" x2="440" y2="420" />
                  <line x1="550" y1="0" x2="550" y2="420" />
                  <line x1="650" y1="0" x2="650" y2="420" />
                </g>

                {/* Thames River Fork */}
                <path
                  d="M 40 30 Q 150 110 170 220 Q 185 280 80 390"
                  fill="none"
                  stroke="#1B3D66"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 170 220 Q 250 245 310 340 Q 345 385 430 410"
                  fill="none"
                  stroke="#1B3D66"
                  strokeWidth="16"
                  strokeLinecap="round"
                />

                {/* Major London Arterials */}
                <g stroke="#29486E" strokeWidth="3.5">
                  {/* Oxford St */}
                  <line x1="0" y1="125" x2="720" y2="125" />
                  {/* Dundas St */}
                  <line x1="0" y1="238" x2="720" y2="238" />
                  {/* Richmond St */}
                  <line x1="362" y1="0" x2="362" y2="420" />
                  {/* Wellington Rd */}
                  <line x1="495" y1="0" x2="495" y2="420" />
                </g>

                {/* Delivery Radius Ring */}
                <circle
                  cx="362"
                  cy="202"
                  r="116"
                  fill="#C5A059"
                  fillOpacity="0.06"
                  stroke="#C5A059"
                  strokeOpacity="0.35"
                  strokeDasharray="6 6"
                  strokeWidth="1.5"
                />

                {/* Street Labels */}
                <g fill="#7F97B5" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="1.5">
                  <text x="520" y="118">OXFORD ST E</text>
                  <text x="520" y="230">DUNDAS ST</text>
                  <text x="372" y="48">RICHMOND ST</text>
                  <text x="505" y="388">WELLINGTON ST</text>
                  <text x="48" y="325" fill="#4E75A3">THAMES RIVER</text>
                </g>

                {/* Location Pin */}
                <g transform="translate(362, 202)">
                  <circle r="18" fill="#C5A059" fillOpacity="0.2" />
                  <circle r="8" fill="#C5A059" stroke="#0B192C" strokeWidth="2.5" />
                </g>
              </svg>

              {/* Top Editorial Map Header */}
              <div className="relative z-10 flex items-center justify-between px-5 py-4 bg-gradient-to-b from-[#0B192C]/85 to-transparent">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#C5A059]">
                  London, Ontario · Local Service Area
                </span>
                <span className="text-xs text-[#CBD5E1] tabular-nums">42.9849° N, 81.2453° W</span>
              </div>

              {/* Bottom Map Location Card */}
              <div className="relative z-10 m-4 sm:m-5 p-4 sm:p-5 bg-[#0B192C]/92 backdrop-blur-md border border-[#C5A059]/30 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#FAF8F5]">
                    The Bluebay Bistro · London, ON
                  </p>
                  <p className="text-xs text-[#CBD5E1] mt-0.5">
                    1572 Dylan Street, London, Ontario · Free Pickup &amp; Flat $8.00 Local Delivery
                  </p>
                </div>
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] transition-colors whitespace-nowrap shrink-0"
                >
                  Order Online
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Footer Row */}
        <div className="mt-16 pt-8 border-t border-[#FAF8F5]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p className="font-serif text-base text-[#FAF8F5]">The Bluebay Bistro</p>
          <p>
            &copy; {new Date().getFullYear()} The Bluebay Bistro · London, Ontario, Canada. All
            prices in CAD.
          </p>
        </div>
      </div>
    </footer>
  );
}
