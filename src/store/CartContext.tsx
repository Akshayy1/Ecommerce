import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../api/products';

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string | number) => void;
  decreaseQuantity: (productId: string | number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('cartState');
      if (stored) return JSON.parse(stored);
    } catch (err) {
      console.error('Failed to parse cart from local storage', err);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('cartState', JSON.stringify(items));
  }, [items]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((p) => String(p.id) === String(product.id));
      if (existing) {
        return prev.map((p) =>
          String(p.id) === String(product.id)
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string | number) => {
    setItems((prev) => prev.filter((p) => String(p.id) !== String(productId)));
  };

  const decreaseQuantity = (productId: string | number) => {
    setItems((prev) => {
      const existing = prev.find((p) => String(p.id) === String(productId));
      if (existing && existing.quantity > 1) {
        return prev.map((p) =>
          String(p.id) === String(productId)
            ? { ...p, quantity: p.quantity - 1 }
            : p
        );
      }
      return prev.filter((p) => String(p.id) !== String(productId));
    });
  };

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalAmount,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
