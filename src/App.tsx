import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { CateringSection } from './components/CateringSection';
import { Hero } from './components/Hero';
import { LocationFooter } from './components/LocationFooter';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderCartDrawer } from './components/OrderCartDrawer';
import { StorySection } from './components/StorySection';
import {
  CartItem,
  FulfillmentMethod,
  MenuFilterTab,
  MenuItem,
  SpiceLevel,
} from './data/menuData';

const CART_STORAGE_KEY = 'bluebay_bistro_cart_v1';

interface PersistedCartState {
  items: CartItem[];
  fulfillmentMethod: FulfillmentMethod;
  spiceLevel: SpiceLevel;
  kitchenNotes: string;
}

function loadInitialCart(): PersistedCartState {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return {
        items: [],
        fulfillmentMethod: 'pickup',
        spiceLevel: 'Medium',
        kitchenNotes: '',
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedCartState>;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      fulfillmentMethod: parsed.fulfillmentMethod === 'delivery' ? 'delivery' : 'pickup',
      spiceLevel:
        parsed.spiceLevel === 'Mild' ||
        parsed.spiceLevel === 'Medium' ||
        parsed.spiceLevel === 'Authentic Hot'
          ? parsed.spiceLevel
          : 'Medium',
      kitchenNotes: typeof parsed.kitchenNotes === 'string' ? parsed.kitchenNotes : '',
    };
  } catch {
    return {
      items: [],
      fulfillmentMethod: 'pickup',
      spiceLevel: 'Medium',
      kitchenNotes: '',
    };
  }
}

export default function App() {
  const initialCart = useMemo(() => loadInitialCart(), []);

  const [cartItems, setCartItems] = useState<CartItem[]>(initialCart.items);
  const [fulfillmentMethod, setFulfillmentMethod] = useState<FulfillmentMethod>(
    initialCart.fulfillmentMethod
  );
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>(initialCart.spiceLevel);
  const [kitchenNotes, setKitchenNotes] = useState<string>(initialCart.kitchenNotes);

  const [activeTab, setActiveTab] = useState<MenuFilterTab>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedCartState = {
        items: cartItems,
        fulfillmentMethod,
        spiceLevel,
        kitchenNotes,
      };
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cartItems, fulfillmentMethod, spiceLevel, kitchenNotes]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    };
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.dishId] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookCatering = () => {
    scrollToElement('catering');
    window.setTimeout(() => {
      const nameInput = document.getElementById('catering-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 550);
  };

  const handleOrderPickup = () => {
    setFulfillmentMethod('pickup');
    if (cartItems.length > 0) {
      setIsCartOpen(true);
    } else {
      setActiveTab('individual');
      scrollToElement('menu');
    }
  };

  const handleAddToOrder = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.dishId === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.dishId === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { dishId: item.id, quantity: 1 }];
    });

    setRecentlyAddedId(item.id);
    if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1200);

    setToastMessage(`Added ${item.name} to your order`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.dishId === dishId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (dishId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.dishId !== dishId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setKitchenNotes('');
  };

  const handleBrowseFromEmptyCart = () => {
    setIsCartOpen(false);
    scrollToElement('menu');
  };

  return (
    <div className="min-h-screen bg-[#0B192C] text-[#FAF8F5]">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onBookCatering={handleBookCatering}
      />

      <main>
        <Hero
          onExploreMenu={() => scrollToElement('menu')}
          onOrderPickup={handleOrderPickup}
        />

        <MenuSection
          activeTab={activeTab}
          onTabChange={setActiveTab}
          cartQuantities={cartQuantities}
          recentlyAddedId={recentlyAddedId}
          onAddToOrder={handleAddToOrder}
        />

        <StorySection onBookCatering={handleBookCatering} />

        <CateringSection />
      </main>

      <LocationFooter />

      <OrderCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        fulfillmentMethod={fulfillmentMethod}
        onFulfillmentChange={setFulfillmentMethod}
        spiceLevel={spiceLevel}
        onSpiceLevelChange={setSpiceLevel}
        kitchenNotes={kitchenNotes}
        onKitchenNotesChange={setKitchenNotes}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={handleBrowseFromEmptyCart}
      />

      {/* Non-Intrusive Add-to-Order Toast */}
      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#0B192C] text-[#FAF8F5] border border-[#C5A059]/45 shadow-2xl rounded-sm px-4 py-3 flex items-center gap-3"
        >
          <span className="w-6 h-6 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
          </span>
          <p className="text-xs sm:text-sm font-medium text-[#FAF8F5] flex-1">{toastMessage}</p>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>View Cart</span>
          </button>
        </div>
      )}
    </div>
  );
}
