import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface QuoteCartItem {
  id: string;
  productSlug: string;
  name: string;
  image: string;
  fallbackImage?: string;
  configurationSummary: string;
  specs?: Record<string, string>;
  quantity: number;
}

interface QuoteCartContextValue {
  items: QuoteCartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<QuoteCartItem, 'id'>) => void;
  addItems: (newItems: Omit<QuoteCartItem, 'id'>[]) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalCount: number;
}

const QuoteCartContext = createContext<QuoteCartContextValue | null>(null);

const STORAGE_KEY = 'tsc_quote_cart_v1';

export function QuoteCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteCartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addItem = (incoming: Omit<QuoteCartItem, 'id'>) => {
    setItems((prev) => {
      const key = `${incoming.productSlug}::${incoming.configurationSummary}`;
      const existing = prev.find(
        (i) => `${i.productSlug}::${i.configurationSummary}` === key
      );
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + incoming.quantity } : i
        );
      }
      return [
        ...prev,
        {
          ...incoming,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const addItems = (newItems: Omit<QuoteCartItem, 'id'>[]) => {
    setItems((prev) => {
      const updated = [...prev];
      for (const incoming of newItems) {
        const key = `${incoming.productSlug}::${incoming.configurationSummary}`;
        const existingIdx = updated.findIndex(
          (i) => `${i.productSlug}::${i.configurationSummary}` === key
        );
        if (existingIdx >= 0) {
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + incoming.quantity,
          };
        } else {
          updated.push({
            ...incoming,
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          });
        }
      }
      return updated;
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <QuoteCartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        addItems,
        updateQuantity,
        removeItem,
        clearCart,
        totalCount,
      }}
    >
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) throw new Error('useQuoteCart must be used within QuoteCartProvider');
  return ctx;
}
