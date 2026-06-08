import React from 'react';
import { useCart } from '../store/CartContext';

const Footer: React.FC = () => {
  const { totalItems, totalAmount } = useCart();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-4 px-6 flex items-center justify-between flex-wrap gap-4 mt-auto" id="app-footer">
      <span className="text-sm text-zinc-500">© 2024 ShopWave</span>
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase text-zinc-500 font-medium">Items</span>
          <span className="text-sm font-semibold text-zinc-300" id="footer-cart-count">{totalItems}</span>
        </div>
        <div className="w-px h-8 bg-zinc-800" />
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase text-zinc-500 font-medium">Total</span>
          <span className="text-sm font-semibold text-zinc-300" id="footer-cart-total">${totalAmount.toFixed(2)}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
