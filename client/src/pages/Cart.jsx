// pages/Cart.jsx - view/edit cart, then go to checkout
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag } from 'lucide-react';
import CartItem from '../components/CartItem';
import Loader from '../components/Loader';
import { fetchCart, updateCartItem, removeFromCart, selectCartItems, selectCartTotal } from '../store/slices/cartSlice';
import { selectUser } from '../store/slices/authSlice';
import { formatPKR } from '../utils/format';
import BackLink from '../components/BackLink';

export default function Cart() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const status = useSelector((state) => state.cart.status);
  const error = useSelector((state) => state.cart.error);

  useEffect(() => {
    if (user) dispatch(fetchCart());
  }, [user, dispatch]);

  if (status === 'loading' && items.length === 0) return <Loader />;

  if (!user) {
    return (
      <div className="empty-state">
        <ShoppingBag size={40} />
        <h2>Sign in to view your cart</h2>
        <p>Your cart is linked to your account. Sign in to manage items and checkout.</p>
        <Link to="/login" state={{ from: '/cart' }} className="btn btn-primary">Sign in</Link>
        <Link to="/shop" className="btn btn-secondary">Continue shopping</Link>
      </div>
    );
  }

  if (status === 'failed' && items.length === 0) {
    return (
      <div className="empty-state" role="alert">
        <ShoppingBag size={40} />
        <h2>We couldn’t load your cart</h2>
        <p>{error || 'Please try again in a moment.'}</p>
        <button type="button" className="btn btn-primary" onClick={() => dispatch(fetchCart())}>
          Try again
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <ShoppingBag size={40} />
        <h2>Your cart is empty</h2>
        <p>Browse the catalog and add something you like.</p>
        <Link to="/shop" className="btn btn-primary">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <BackLink to="/shop">Continue shopping</BackLink>
      <h1>Your Cart</h1>
      {status === 'failed' && error && (
        <div className="cart-error-notice" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-secondary" onClick={() => dispatch(fetchCart())}>
            Refresh cart
          </button>
        </div>
      )}

      <div className="cart-items">
        {items.map((item) => (
          <CartItem
            key={item.product._id}
            item={item}
            onUpdateQuantity={(productId, quantity) => dispatch(updateCartItem({ productId, quantity }))}
            onRemove={(productId) => dispatch(removeFromCart(productId))}
          />
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: {formatPKR(total)}</h3>
        <Link to="/checkout" className="btn btn-primary">Checkout</Link>
      </div>
    </div>
  );
}
