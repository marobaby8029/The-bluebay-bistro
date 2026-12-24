import { Check, Clock, Plus, Truck, Utensils } from 'lucide-react';
import {
  formatCad,
  LONDON_DELIVERY_FEE,
  MENU_ITEMS,
  MenuFilterTab,
  MenuItem,
} from '../data/menuData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  activeTab: MenuFilterTab;
  onTabChange: (tab: MenuFilterTab) => void;
  cartQuantities: Record<string, number>;
  recentlyAddedId: string | null;
  onAddToOrder: (item: MenuItem) => void;
}

const FILTER_TABS: Array<{ id: MenuFilterTab; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'individual', label: 'Individual Plates & Snacks' },
  { id: 'catering', label: 'Party Trays & Bowls (Catering)' },
];

export function MenuSection({
  activeTab,
  onTabChange,
  cartQuantities,
  recentlyAddedId,
  onAddToOrder,
}: MenuSectionProps) {
  const headerReveal = useScrollReveal();
  const orderInfoReveal = useScrollReveal();

  const filteredItems =
    activeTab === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="menu" className="bg-[#FAF8F5] text-[#0B192C] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Section Heading */}
        <div
          ref={headerReveal.ref}
          className={`reveal-base ${headerReveal.isVisible ? 'reveal-visible' : ''} flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0B192C]/12`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9A7835] mb-3">
              Curated Kitchen &amp; Catering
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#0B192C] [text-wrap:balance]">
              Menu &amp; Catering Trays
            </h2>
            <p className="mt-3 text-base text-[#2D3748] leading-relaxed">
              Every plate and party tray is prepared fresh in our London kitchen using traditional
              Nigerian spices, slow-reduced pepper bases, and premium cuts. All prices in CAD.
            </p>
          </div>

          {/* Interactive Tabbed Category Filter */}
          <div
            role="tablist"
            aria-label="Filter menu categories"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFEAE1] rounded-sm border border-[#0B192C]/10 self-start lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C] ${
                    isActive
                      ? 'bg-[#0B192C] text-[#FAF8F5] shadow-sm'
                      : 'text-[#2D3748] hover:text-[#0B192C] hover:bg-[#FAF8F5]/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Editorial Dish Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredItems.map((item) => {
            const quantityInCart = cartQuantities[item.id] ?? 0;
            const justAdded = recentlyAddedId === item.id;

            return (
              <article
                key={item.id}
                className="group flex flex-col bg-white border border-[#0B192C]/10 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059]/60 hover:shadow-[0_14px_34px_rgba(11,25,44,0.08)]"
              >
                {/* Dish Photography with Gentle Hover Zoom */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#12243D]">
                  <ResilientImage
                    src={item.imagePath}
                    alt={item.imageAlt}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-col flex-1 p-6">
                  {/* Quiet Unboxed Serving Size & Tag Metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] mb-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-semibold text-[#9A7835] whitespace-nowrap">
                        {item.servingSize}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-[#4A5568]">{item.tag}</span>
                    </div>
                    {item.requiresAdvanceNotice && (
                      <span className="text-[11px] font-medium text-[#0B192C]/75 whitespace-nowrap shrink-0">
                        24h Notice
                      </span>
                    )}
                  </div>

                  {/* Dish Title & Right-Aligned Price */}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-[#0B192C]">
                      {item.name}
                    </h3>
                    <span className="text-lg font-semibold text-[#0B192C] tabular-nums whitespace-nowrap shrink-0">
                      {formatCad(item.priceCad)}
                    </span>
                  </div>

                  {/* Concise Mouthwatering Description */}
                  <p className="mt-3 text-sm leading-relaxed text-[#2D3748] flex-1">
                    {item.description}
                  </p>

                  {/* Action Footer */}
                  <div className="mt-6 pt-4 border-t border-[#0B192C]/8 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#4A5568] tabular-nums">
                      {quantityInCart > 0
                        ? `${quantityInCart} in your order`
                        : item.category === 'catering'
                          ? 'Feeds a group · CAD'
                          : 'Made fresh to order'}
                    </span>

                    <button
                      type="button"
                      onClick={() => onAddToOrder(item)}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C] ${
                        justAdded
                          ? 'bg-[#0B192C] text-[#C5A059]'
                          : 'bg-[#0B192C] text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#0B192C]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" strokeWidth={2.25} />
                          <span>Add to Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Order Info & Preparation Standards Strip (#order-info) */}
        <div
          id="order-info"
          ref={orderInfoReveal.ref}
          className={`reveal-base ${orderInfoReveal.isVisible ? 'reveal-visible' : ''} mt-20 pt-12 border-t border-[#0B192C]/12`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border border-[#0B192C]/10 rounded-sm">
              <Utensils className="w-5 h-5 text-[#9A7835] mb-3.5" strokeWidth={1.75} />
              <h3 className="font-serif text-lg font-semibold text-[#0B192C]">
                Fresh Pickup in London, ON
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                Individual plates and pastries are cooked to order for hot pickup—typically ready in
                25–35 minutes. Customize your preferred spice heat in the order cart.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#0B192C]/10 rounded-sm">
              <Truck className="w-5 h-5 text-[#9A7835] mb-3.5" strokeWidth={1.75} />
              <h3 className="font-serif text-lg font-semibold text-[#0B192C]">
                Local London Delivery ({formatCad(LONDON_DELIVERY_FEE)})
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                Flat {formatCad(LONDON_DELIVERY_FEE)} CAD local delivery across London, Ontario—from
                Downtown and Old North to Masonville and White Oaks. Standard 13% Ontario HST
                applies at checkout.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#0B192C]/10 rounded-sm">
              <Clock className="w-5 h-5 text-[#9A7835] mb-3.5" strokeWidth={1.75} />
              <h3 className="font-serif text-lg font-semibold text-[#0B192C]">
                24-Hour Notice on Large Trays
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                Party bowls and large catering trays are slow-roasted and simmered in dedicated
                batches. Please allow at least 24 hours advance notice for all trays and group
                events.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
