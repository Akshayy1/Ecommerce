import React from 'react';
import { Product } from '../api/products';
import { useCart } from '../store/CartContext';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { addToCart } = useCart();
  const imgSrc = Array.isArray(product.images) ? product.images[0] : (product.images as unknown as string);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden cursor-pointer flex flex-col transition-colors duration-200 hover:border-zinc-600 group"
      onClick={onClick}
    >
      <div className="w-full pt-[72%] relative overflow-hidden bg-zinc-950 border-b border-zinc-800">
        <img
          src={imgSrc}
          alt={product.title}
          className="absolute top-0 left-0 w-full h-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/18181b/a1a1aa?text=No+Image'; }}
        />
        {product.category && (
          <span className="absolute top-2 right-2 bg-zinc-800 text-zinc-100 border border-zinc-700 text-xs font-medium py-0.5 px-2 rounded">
            {product.category.name}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-sm font-medium text-zinc-100 leading-snug line-clamp-2 m-0">{product.title}</p>
        <div className="flex justify-between items-center mt-auto pt-4">
          <p className="text-lg font-semibold text-zinc-100 m-0 p-0">${product.price}</p>
          <button
            onClick={handleAddToCart}
            className="bg-zinc-800 text-zinc-100 border border-zinc-700 rounded-md py-1.5 px-3 text-sm font-medium transition-colors hover:bg-zinc-700 hover:text-white"
            title="Add to Cart"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
