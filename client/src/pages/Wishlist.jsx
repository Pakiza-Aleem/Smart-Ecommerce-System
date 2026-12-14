// pages/Wishlist.jsx - server-backed for signed-in users and locally saved for guests.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import Loader from '../components/Loader';
import { fetchWishlist, selectWishlistProducts } from '../store/slices/wishlistSlice';
import { selectUser } from '../store/slices/authSlice';
import BackLink from '../components/BackLink';

export default function Wishlist() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const products = useSelector(selectWishlistProducts);
  const status = useSelector((state) => state.wishlist.status);

  useEffect(() => {
    if (user) dispatch(fetchWishlist());
  }, [user, dispatch]);

  if (status === 'loading' && products.length === 0) return <Loader />;

  if (products.length === 0) {
    return (
      <div className="empty-state wishlist-empty-state">
        <Heart size={40} />
        <h2>Your wishlist is empty</h2>
        <p>
          {user
            ? 'Tap the heart on any product to save it here.'
            : 'Add products here, then sign in to access your wishlist anywhere.'}
        </p>
        <Link to="/shop" className="btn btn-primary">Browse the Shop</Link>
        {!user && <Link to="/login" className="btn btn-secondary">Sign in</Link>}
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <BackLink to="/shop">Back to shop</BackLink>
      <div className="wishlist-heading">
        <div>
          <h1>Wishlist</h1>
          {!user && <p className="muted">Saved on this device. Sign in to access your wishlist anywhere.</p>}
        </div>
        {!user && <Link to="/login" className="btn btn-secondary">Sign in</Link>}
      </div>
      <ProductGrid products={products} loading={false} />
    </div>
  );
}
