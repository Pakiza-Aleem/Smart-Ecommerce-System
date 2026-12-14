// App.jsx - defines every page route in ZENTRO
import { useEffect, useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ZenWidget from './components/ZenWidget';
import NotificationToast from './components/NotificationToast';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import Support from './pages/Support';

import { logout, selectUser } from './store/slices/authSlice';
import { fetchCart, clearCartState } from './store/slices/cartSlice';
import { fetchWishlist, clearWishlistState } from './store/slices/wishlistSlice';
import { showNotification } from './store/slices/notificationSlice';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const user = useSelector(selectUser);

  // Keep cart + wishlist in sync with who's logged in - this is the Redux
  // replacement for the old CartContext's "refetch when user changes" effect.
  useEffect(() => {
    if (user) {
      dispatch(fetchCart());
      dispatch(fetchWishlist())
        .unwrap()
        .catch((error) => {
          if (localStorage.getItem('ZENTRO_token')) {
            dispatch(showNotification({
              message: typeof error === 'string' ? error : error?.message || 'Could not load your wishlist.',
              type: 'error',
            }));
          }
        });
    } else {
      dispatch(clearCartState());
      dispatch(clearWishlistState());
    }
  }, [user, dispatch]);

  useEffect(() => {
    function handleSessionExpired() {
      dispatch(logout());
      dispatch(showNotification({
        message: 'Your session expired. Please sign in again.',
        type: 'info',
        actionLabel: 'Sign in',
        actionTo: '/login',
        actionState: { from: location },
      }));
    }

    window.addEventListener('zentro:session-expired', handleSessionExpired);
    return () => window.removeEventListener('zentro:session-expired', handleSessionExpired);
  }, [dispatch, location]);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/support/:topic" element={<Support />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
      <ZenWidget />
      <NotificationToast />
    </>
  );
}
