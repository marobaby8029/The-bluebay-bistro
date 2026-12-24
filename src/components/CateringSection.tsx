import { FormEvent, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, RotateCcw, Users } from 'lucide-react';
import { formatCad, FulfillmentMethod, MENU_ITEMS } from '../data/menuData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface CateringSubmission {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: string;
  fulfillment: FulfillmentMethod;
  selectedTrays: string[];
  notes: string;
}

export function CateringSection() {
  const { ref, isVisible } = useScrollReveal();
  const cateringOptions = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === 'catering'),
    []
  );

  const minDate = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('25–50 Guests');
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [selectedTrays, setSelectedTrays] = useState<string[]>([
    'Jollof Rice and Chicken (Large Tray)',
  ]);
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<CateringSubmission | null>(null);

  const toggleTray = (trayName: string) => {
    setSelectedTrays((prev) =>
      prev.includes(trayName)
        ? prev.filter((name) => name !== trayName)
        : [...prev, trayName]
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !eventDate) {
      setErrorMessage('Please complete your name, email, phone number, and preferred event date.');
      return;
    }

    setErrorMessage(null);
    const refDigits = Math.floor(1000 + Math.random() * 9000);
    setConfirmation({
      referenceId: `EVT-${refDigits}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventDate,
      guestCount,
      fulfillment,
      selectedTrays,
      notes: notes.trim(),
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setEventDate('');
    setGuestCount('25–50 Guests');
    setFulfillment('pickup');
    setSelectedTrays(['Jollof Rice and Chicken (Large Tray)']);
    setNotes('');
    setErrorMessage(null);
  };

  return (
    <section
      id="catering"
      className="bg-[#FAF8F5] text-[#0B192C] py-20 sm:py-28 border-t border-[#0B192C]/10"
    >
      <div
        ref={ref}
        className={`reveal-base ${isVisible ? 'reveal-visible' : ''} max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start`}
      >
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#9A7835] mb-3">
            Celebrations &amp; Corporate Events
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#0B192C] [text-wrap:balance]">
            Catering &amp; Custom Event Inquiry
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#2D3748]">
            Hosting a family celebration, graduation dinner, church gathering, or office lunch in
            London, Ontario? Tell us about your event and we will prepare a custom combination of
            trays, bowls, and fresh meatpies.
          </p>

          {/* Reference Catering Menu Guide */}
          <div className="mt-8 pt-7 border-t border-[#0B192C]/12 space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0B192C]">
              Signature Catering Trays (CAD)
            </p>
            <ul className="space-y-3">
              {cateringOptions.map((tray) => (
                <li
                  key={tray.id}
                  className="flex items-baseline justify-between gap-4 text-sm border-b border-[#0B192C]/8 pb-2.5"
                >
                  <div>
                    <span className="font-medium text-[#0B192C]">{tray.name}</span>
                    <span className="block text-xs text-[#4A5568] mt-0.5">{tray.tag}</span>
                  </div>
                  <span className="font-semibold text-[#0B192C] tabular-nums shrink-0">
                    {formatCad(tray.priceCad)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#4A5568] leading-relaxed">
              Large Trays &amp; Party Bowls require at least 24 hours advance notice. Additional
              meatpie trays and custom spice levels available upon request.
            </p>
          </div>
        </div>

        {/* Right Form / Confirmation Column */}
        <div className="lg:col-span-7 bg-white border border-[#0B192C]/12 rounded-sm p-6 sm:p-10 shadow-[0_12px_36px_rgba(11,25,44,0.05)]">
          {confirmation ? (
            <div className="py-4">
              <div className="flex items-center gap-3 text-[#0B192C]">
                <CheckCircle2 className="w-7 h-7 text-[#9A7835] shrink-0" strokeWidth={1.75} />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#9A7835]">
                    Inquiry Confirmed · Ref {confirmation.referenceId}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] mt-0.5">
                    We Have Received Your Catering Request
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#2D3748]">
                Thank you, <strong className="text-[#0B192C]">{confirmation.fullName}</strong>. Our
                London kitchen team will reach out within 24 hours at{' '}
                <span className="font-medium text-[#0B192C]">{confirmation.phone}</span> or{' '}
                <span className="font-medium text-[#0B192C]">{confirmation.email}</span> to finalize
                tray quantities and timing.
              </p>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#FAF8F5] border border-[#0B192C]/10 rounded-sm text-sm">
                <div>
                  <dt className="text-xs text-[#4A5568]">Event Date</dt>
                  <dd className="mt-1 font-semibold text-[#0B192C] tabular-nums">
                    {confirmation.eventDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5568]">Estimated Guest Count</dt>
                  <dd className="mt-1 font-semibold text-[#0B192C]">{confirmation.guestCount}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5568]">Fulfillment Preference</dt>
                  <dd className="mt-1 font-semibold text-[#0B192C]">
                    {confirmation.fulfillment === 'pickup'
                      ? 'Pickup in London, ON'
                      : 'Local London Delivery'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5568]">Selected Trays</dt>
                  <dd className="mt-1 font-medium text-[#0B192C]">
                    {confirmation.selectedTrays.length > 0
                      ? confirmation.selectedTrays.join(', ')
                      : 'Custom chef recommendation'}
                  </dd>
                </div>
                {confirmation.notes && (
                  <div className="sm:col-span-2 pt-2 border-t border-[#0B192C]/10">
                    <dt className="text-xs text-[#4A5568]">Event &amp; Dietary Notes</dt>
                    <dd className="mt-1 text-[#2D3748]">{confirmation.notes}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-[#0B192C]/25 text-[#0B192C] rounded-sm hover:border-[#0B192C] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Submit Another Inquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                  Request Custom Event Catering
                </h3>
                <p className="mt-1 text-sm text-[#4A5568]">
                  Share your event date, guest count, and preferred dishes for a tailored London, ON
                  quote.
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 text-sm text-[#7F1D1D] bg-[#FEF2F2] border border-[#FECACA] rounded-sm"
                >
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="catering-name"
                    className="block text-xs font-semibold text-[#0B192C] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="catering-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Adaeze Okafor"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#0B192C]/20 rounded-sm text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="catering-phone"
                    className="block text-xs font-semibold text-[#0B192C] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="catering-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="519-555-0194"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#0B192C]/20 rounded-sm text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="catering-email"
                    className="block text-xs font-semibold text-[#0B192C] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="catering-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#0B192C]/20 rounded-sm text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="catering-date"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#9A7835]" />
                    <span>Event Date *</span>
                  </label>
                  <input
                    id="catering-date"
                    type="date"
                    min={minDate}
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#0B192C]/20 rounded-sm text-[#0B192C] tabular-nums focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="catering-guests"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] mb-1.5"
                  >
                    <Users className="w-3.5 h-3.5 text-[#9A7835]" />
                    <span>Estimated Guests</span>
                  </label>
                  <select
                    id="catering-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#0B192C]/20 rounded-sm text-[#0B192C] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                  >
                    <option value="10–25 Guests">10–25 Guests</option>
                    <option value="25–50 Guests">25–50 Guests</option>
                    <option value="50–100 Guests">50–100 Guests</option>
                    <option value="100+ Guests">100+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Fulfillment Toggle */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#0B192C] mb-2">
                  Fulfillment Preference
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`px-4 py-3 text-left text-sm rounded-sm border transition-all cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'bg-[#0B192C] text-[#FAF8F5] border-[#0B192C]'
                        : 'bg-[#FAF8F5] text-[#2D3748] border-[#0B192C]/15 hover:border-[#C5A059]'
                    }`}
                  >
                    <span className="block font-semibold">Pickup in London, ON</span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        fulfillment === 'pickup' ? 'text-[#CBD5E1]' : 'text-[#4A5568]'
                      }`}
                    >
                      Collect hot trays directly from our bistro
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`px-4 py-3 text-left text-sm rounded-sm border transition-all cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'bg-[#0B192C] text-[#FAF8F5] border-[#0B192C]'
                        : 'bg-[#FAF8F5] text-[#2D3748] border-[#0B192C]/15 hover:border-[#C5A059]'
                    }`}
                  >
                    <span className="block font-semibold">Local London Delivery</span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        fulfillment === 'delivery' ? 'text-[#CBD5E1]' : 'text-[#4A5568]'
                      }`}
                    >
                      Direct drop-off to your venue in London, ON
                    </span>
                  </button>
                </div>
              </fieldset>

              {/* Tray Interests */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#0B192C] mb-2">
                  Interested Party Trays &amp; Bowls
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cateringOptions.map((tray) => {
                    const checked = selectedTrays.includes(tray.name);
                    return (
                      <label
                        key={tray.id}
                        className={`flex items-start gap-2.5 p-3 rounded-sm border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#FAF8F5] border-[#C5A059] text-[#0B192C]'
                            : 'bg-white border-[#0B192C]/12 text-[#2D3748] hover:border-[#0B192C]/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTray(tray.name)}
                          className="mt-0.5 accent-[#0B192C]"
                        />
                        <span className="leading-snug">
                          <span className="font-semibold block text-[#0B192C]">{tray.name}</span>
                          <span className="text-[#4A5568] tabular-nums">
                            {formatCad(tray.priceCad)} CAD
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="catering-notes"
                  className="block text-xs font-semibold text-[#0B192C] mb-1.5"
                >
                  Custom Tray Requests, Spice Level or Dietary Notes
                </label>
                <textarea
                  id="catering-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Let us know preferred spice levels, add-on meatpie counts, venue delivery window, or allergies..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#0B192C]/20 rounded-sm text-[#0B192C] placeholder:text-[#64748B] focus:outline-none focus:border-[#C5A059] focus:bg-white transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold tracking-wide bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
              >
                Submit Catering Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
