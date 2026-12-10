import { useMemo, useState } from 'react';
import { MENU_ITEMS, MenuItem } from './data/cafeData';
import { CartLine } from './utils/whatsapp';
import { DemoPreviewBar } from './components/DemoPreviewBar';
import { CustomizeModal } from './components/CustomizeModal';
import { HeroSection } from './components/HeroSection';
import { PinnedShowcase } from './components/PinnedShowcase';
import { MenuSection } from './components/MenuSection';
import { DeliveryBookingHub } from './components/DeliveryBookingHub';
import { ReservationSection } from './components/ReservationSection';
import { StoryReviewsSection } from './components/StoryReviewsSection';
import { FooterSection } from './components/FooterSection';
import { WhatsAppCartDrawer } from './components/WhatsAppCartDrawer';

export function App() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Pre-seed 1 signature coffee + 1 croissant OR keep empty? Let's keep clean empty or allow 1-click add;
  // keeping empty initially with clear "Add to Order" buttons prevents fake state, and clicking "Add Signature Brew" or any menu item immediately reveals the floating bar!
  const [cart, setCart] = useState<Record<string, number>>({});

  const addItem = (item: MenuItem) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  };

  const updateQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const clearCart = () => setCart({});

  const cartLines: CartLine[] = useMemo(() => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, quantity } : null;
      })
      .filter((entry): entry is CartLine => entry !== null);
  }, [cart]);

  const cartCount = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.quantity, 0),
    [cartLines]
  );

  const cartTotal = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.item.priceInr * l.quantity, 0),
    [cartLines]
  );

  const handleAddFeatured = () => {
    const featured = MENU_ITEMS[0];
    if (featured) {
      addItem(featured);
      setCartOpen(true);
    }
  };

  const scrollToReservations = () => {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1E9] text-[#1E1611]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <DemoPreviewBar
        visible={bannerVisible}
        onDismiss={() => setBannerVisible(false)}
        onOpenCustomize={() => setCustomizeOpen(true)}
      />

      <HeroSection
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenReserve={scrollToReservations}
      />

      <main id="main-content">
        <PinnedShowcase onAddFeatured={handleAddFeatured} />

        <MenuSection
          cart={cart}
          onAddItem={addItem}
          onUpdateQty={updateQty}
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartCount}
          cartTotal={cartTotal}
        />

        <DeliveryBookingHub
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartCount}
        />

        <ReservationSection />

        <StoryReviewsSection onOpenCustomize={() => setCustomizeOpen(true)} />
      </main>

      <FooterSection onOpenCustomize={() => setCustomizeOpen(true)} />

      <WhatsAppCartDrawer
        open={cartOpen}
        onOpen={() => setCartOpen(true)}
        onClose={() => setCartOpen(false)}
        lines={cartLines}
        onUpdateQty={updateQty}
        onClearCart={clearCart}
      />

      <CustomizeModal
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
      />
    </div>
  );
}

export default App;
