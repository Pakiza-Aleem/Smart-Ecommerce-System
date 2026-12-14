// pages/Home.jsx - hero, category-wise swipeable featured strips, Meet ZEN, Why ZENTRO
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Camera,
  Cable,
  HardDrive,
  House,
  Laptop,
  Package,
  Router,
  Smartphone,
  Tablet,
  Watch,
} from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import {
  fetchProducts,
  selectProducts,
  selectProductError,
  selectProductStatus,
} from '../store/slices/productSlice';
import { openZenPanel, setActiveOperation } from '../store/slices/aiSlice';
import { CATEGORIES } from './Shop';

const FEATURED_CATEGORIES = CATEGORIES.filter(Boolean);
const PREVIEW_PER_CATEGORY = 4;
const CATEGORY_ICONS = {
  Smartphones: Smartphone,
  Laptops: Laptop,
  Tablets: Tablet,
  Smartwatches: Watch,
  Cameras: Camera,
  'Smart Home': House,
  Networking: Router,
  Storage: HardDrive,
  Accessories: Cable,
};

export default function Home() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductStatus);
  const productError = useSelector(selectProductError);

  useEffect(() => {
    dispatch(fetchProducts({ sort: 'rating' }));
  }, [dispatch]);

  function handleAskZen() {
    dispatch(setActiveOperation('search'));
    dispatch(openZenPanel());
  }

  function byCategory(cat) {
    return products.filter((p) => p.category === cat).slice(0, PREVIEW_PER_CATEGORY);
  }

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">Technology, considered</p>
          <h1>ZEN<span className="hero-title-accent">TRO</span></h1>
          <p className="hero-subtext">Thoughtful tech. Better everyday.</p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Explore Products</Link>
            <button type="button" className="btn btn-secondary" onClick={handleAskZen}>Ask ZEN</button>
          </div>
        </div>
      </section>

      {/* Categories — small icons, horizontally scrollable on phones */}
      <section id="categories">
        <div className="section-heading">
          <h2>Categories</h2>
        </div>
        <div className="category-row">
          {FEATURED_CATEGORIES.map((c) => {
            const CategoryIcon = CATEGORY_ICONS[c] || Package;
            const categoryProduct = products.find((p) => p.category === c && p.image);
            const label = c === 'Smartwatches' ? 'Watches' : c;

            return (
              <Link
                key={c}
                to={`/shop?category=${encodeURIComponent(c)}`}
                className="category-pill"
                aria-label={c}
              >
                <span className="category-pill-thumb" aria-hidden="true">
                  {categoryProduct ? (
                    <img src={categoryProduct.image} alt="" loading="lazy" />
                  ) : (
                    <CategoryIcon size={16} />
                  )}
                </span>
                <span className="category-pill-label">{label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Category-wise featured strips — swipeable on mobile, grid on desktop */}
      <section aria-live="polite">
        {products.length === 0 && (status === 'idle' || status === 'loading') && (
          <div className="home-products-state" role="status">
            <span className="home-products-spinner" aria-hidden="true" />
            <p>Loading featured products...</p>
          </div>
        )}
        {products.length === 0 && status === 'failed' && (
          <div className="home-products-state" role="alert">
            <p>{productError || 'Products could not be loaded.'}</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => dispatch(fetchProducts({ sort: 'rating' }))}
            >
              Try again
            </button>
          </div>
        )}
        {products.length === 0 && status === 'succeeded' && (
          <div className="home-products-state">
            <p>No featured products are available right now.</p>
          </div>
        )}
        {products.length > 0 && FEATURED_CATEGORIES.map((cat) => {
          const items = byCategory(cat);
          if (items.length === 0) return null;
          return (
            <div key={cat} className="category-strip">
              <div className="section-heading">
                <h2>{cat}</h2>
              </div>
              <ProductGrid
                products={items}
                loading={false}
                variant="strip"
                viewAllTo={`/shop?category=${encodeURIComponent(cat)}`}
              />
            </div>
          );
        })}
      </section>

    </div>
  );
}