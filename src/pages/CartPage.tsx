import React from 'react';
import { useHistory } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import Footer from '../components/Footer';

const CartPage: React.FC = () => {
  const history = useHistory();
  const { items, totalAmount, addToCart, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 page-enter">
      <button
        id="back-to-home"
        className="mt-6 mx-8 mb-0 text-zinc-400 hover:text-zinc-100 flex items-center gap-2 cursor-pointer text-sm font-medium w-fit bg-transparent border-none p-0 transition-colors"
        onClick={() => history.push('/')}
      >
        ← Back to Home
      </button>
      <main className="flex-1 py-8 px-8 max-w-[1000px] w-full mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-12 text-base text-zinc-400">
            <p>Your cart is empty.</p>
            <button className="mt-4 bg-zinc-900 border border-zinc-800 text-zinc-100 py-2 px-4 rounded-md cursor-pointer text-sm font-medium transition-colors hover:bg-zinc-800" onClick={() => history.push('/')}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              {items.map((item) => {
                const imgSrc = Array.isArray(item.images) ? item.images[0] : (item.images as unknown as string);
                return (
                  <div key={item.id} className="flex flex-col sm:flex-row bg-zinc-900 border border-zinc-800 rounded-lg p-4 gap-4 transition-colors hover:border-zinc-700">
                    <div className="flex gap-4 w-full">
                      <div className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] rounded-md overflow-hidden shrink-0 bg-zinc-950 border border-zinc-800">
                        <img src={imgSrc} alt={item.title} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/18181b/a1a1aa?text=No+Image'; }} />
                      </div>
                      <div className="flex-1 flex flex-col justify-center gap-1 sm:gap-2">
                        <div className="text-base font-medium leading-snug line-clamp-2 pr-2 text-zinc-100">{item.title}</div>
                        <div className="text-sm text-zinc-400 font-semibold">${item.price}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto pt-4 sm:pt-0 border-t border-zinc-800 sm:border-none gap-4 shrink-0">
                      <div className="flex items-center gap-2 sm:gap-3 bg-zinc-950 py-1 px-2 rounded-md border border-zinc-800">
                        <button className="bg-transparent border-none text-zinc-400 text-lg cursor-pointer w-6 h-6 flex items-center justify-center transition-colors hover:text-zinc-100" onClick={() => decreaseQuantity(item.id)}>-</button>
                        <span className="text-sm font-medium min-w-[20px] text-center text-zinc-100">{item.quantity}</span>
                        <button className="bg-transparent border-none text-zinc-400 text-lg cursor-pointer w-6 h-6 flex items-center justify-center transition-colors hover:text-zinc-100" onClick={() => addToCart(item)}>+</button>
                      </div>
                      <button className="flex items-center justify-center bg-transparent text-red-400 border border-transparent hover:bg-red-400/10 rounded-md cursor-pointer text-sm font-medium h-8 px-3 transition-colors" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-6 bg-zinc-900 border border-zinc-800 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-xl font-bold text-zinc-100">
                Total: <span className="ml-2">${totalAmount.toFixed(2)}</span>
              </div>
              <button className="w-full sm:w-auto bg-purple-600 text-white border-none py-2 px-6 rounded-md text-sm font-medium cursor-pointer transition-colors hover:bg-purple-700" onClick={() => alert('Checkout functionality is coming soon!')}>Proceed to Checkout</button>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
