import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { fetchProductById, Product } from '../api/products';
import { useCart } from '../store/CartContext';
import Footer from '../components/Footer';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err: any) {
        setError(err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
  };

  const images = product
    ? Array.isArray(product.images)
      ? product.images
      : [(product.images as unknown as string)]
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 page-enter">
      <button
        id="back-to-home"
        className="mt-6 mx-8 mb-0 text-zinc-400 hover:text-zinc-100 flex items-center gap-2 cursor-pointer text-sm font-medium w-fit bg-transparent border-none p-0 transition-colors"
        onClick={() => history.push('/')}
      >
        ← Back to Home
      </button>

      {error && <p className="py-12 px-8 text-red-400 text-lg text-center">⚠ {error}</p>}

      {loading && !error && (
        <div className="flex-1 p-8 max-w-[1100px] mx-auto w-full flex gap-12 flex-wrap items-start mt-4">
          <div className="bg-zinc-900 animate-pulse rounded-lg flex-[0_0_420px] h-[420px] border border-zinc-800" />
          <div className="flex-1 flex flex-col gap-4">
            {["h-[180px]", "h-[60px]", "h-[80px]", "h-[120px]", "h-[200px]", "h-[60px]"].map((hClass, i) => (
              <div key={i} className={`bg-zinc-900 animate-pulse rounded-lg border border-zinc-800 ${hClass}`} />
            ))}
          </div>
        </div>
      )}

      {!loading && !error && product && (
        <div className="flex-1 p-8 max-w-[1100px] mx-auto w-full flex gap-10 flex-wrap items-start mt-4">
          <div className="flex-[0_0_420px] max-w-full">
            <img
              id="product-main-image"
              src={images[activeImg]}
              alt={product.title}
              className="w-full rounded-lg border border-zinc-800 object-cover aspect-square bg-zinc-950"
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/420x420/18181b/a1a1aa?text=No+Image'; }}
            />
            {images.length > 1 && (
              <div className="flex gap-2 mt-4 flex-wrap">
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`view-${idx}`}
                    className={`w-16 h-16 rounded-md object-cover border-2 cursor-pointer transition-colors duration-200 ${idx === activeImg ? 'border-zinc-500' : 'border-zinc-800'}`}
                    onClick={() => setActiveImg(idx)}
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x64/18181b/a1a1aa?text=X'; }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-[280px] flex flex-col gap-5">
            {product.category && (
              <span className="inline-flex items-center py-1 px-3 rounded text-zinc-100 bg-zinc-800 border border-zinc-700 text-xs font-medium uppercase w-fit">{product.category.name}</span>
            )}
            <h1 id="product-title" className="text-3xl font-bold leading-snug text-zinc-100 m-0">{product.title}</h1>
            <p id="product-price" className="text-3xl font-bold text-zinc-100 m-0">${product.price}</p>
            <div className="h-px bg-zinc-800" />
            <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">Description</span>
            <p id="product-description" className="text-base leading-relaxed text-zinc-300 m-0">{product.description}</p>
            <div className="h-px bg-zinc-800" />

            <button
              id="add-to-cart-btn"
              className="py-3 px-8 rounded-md border hover:bg-purple-700 text-white text-base font-medium cursor-pointer transition-colors mt-2"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
