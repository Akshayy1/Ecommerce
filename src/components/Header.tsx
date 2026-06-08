import React from 'react';
import { useHistory } from 'react-router-dom';
import { useCart } from '../store/CartContext';

const Header: React.FC = () => {
  const history = useHistory();
  const { totalItems } = useCart();

  return (
    <header className="flex justify-between items-center py-3 px-6 bg-zinc-950 border-b border-zinc-800 sticky top-0 z-50">
      <button className="text-xl font-bold text-zinc-100 cursor-pointer no-underline bg-transparent border-none p-0 hover:text-white transition-colors" onClick={() => history.push('/')}>
        ShopHub
      </button>
      <button className="bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-md py-1.5 px-3 flex items-center gap-2 cursor-pointer text-sm font-medium transition-colors hover:bg-zinc-800" onClick={() => history.push('/cart')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        Cart ({totalItems})
      </button>
    </header>
  );
};

export default Header;
