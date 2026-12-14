// store/slices/wishlistSlice.js - wishlist products, shared by Navbar, Wishlist page,
// and product cards/details (heart control).
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const GUEST_WISHLIST_KEY = 'ZENTRO_guest_wishlist';

function readGuestWishlist() {
  const savedWishlist = localStorage.getItem(GUEST_WISHLIST_KEY);
  if (!savedWishlist) return [];

  try {
    const products = JSON.parse(savedWishlist);
    if (!Array.isArray(products)) throw new TypeError('Expected a product list');
    return products.filter((product) => product && typeof product._id === 'string');
  } catch (error) {
    console.error('Could not read the saved guest wishlist:', error);
    localStorage.removeItem(GUEST_WISHLIST_KEY);
    return [];
  }
}

function saveGuestWishlist(products) {
  localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(products));
}

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const guestProducts = readGuestWishlist();
    for (const product of guestProducts) {
      await api.post('/wishlist', { productId: product._id });
    }

    const { data } = await api.get('/wishlist');
    if (guestProducts.length) localStorage.removeItem(GUEST_WISHLIST_KEY);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Could not load your wishlist.'));
  }
});

export const addToWishlist = createAsyncThunk('wishlist/add', async (product, { getState, rejectWithValue }) => {
  if (!product?._id) return rejectWithValue('A product is required to add it to the wishlist.');

  try {
    if (getState().auth.user) {
      const { data } = await api.post('/wishlist', { productId: product._id });
      return data;
    }

    const guestProducts = readGuestWishlist();
    const products = [
      product,
      ...guestProducts.filter((savedProduct) => savedProduct._id !== product._id),
    ];
    saveGuestWishlist(products);
    return { products };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Could not update your wishlist.'));
  }
});

export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (productId, { getState, rejectWithValue }) => {
  try {
    if (getState().auth.user) {
      const { data } = await api.delete(`/wishlist/${productId}`);
      return data;
    }

    const products = readGuestWishlist().filter((product) => product._id !== productId);
    saveGuestWishlist(products);
    return { products };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Could not update your wishlist.'));
  }
});

const initialState = {
  products: readGuestWishlist(),
  status: 'idle',
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlistState(state) {
      state.products = readGuestWishlist();
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type.startsWith('wishlist/') && action.type.endsWith('/pending'),
        (state) => {
          state.status = 'loading';
        }
      )
      .addMatcher(
        (action) => action.type.startsWith('wishlist/') && action.type.endsWith('/fulfilled'),
        (state, action) => {
          state.status = 'succeeded';
          state.products = action.payload.products;
        }
      )
      .addMatcher(
        (action) => action.type.startsWith('wishlist/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.status = 'failed';
          state.error = action.payload || action.error.message;
        }
      );
  },
});

export const { clearWishlistState } = wishlistSlice.actions;

// selectors
export const selectWishlistProducts = (state) => state.wishlist.products;
export const selectIsWishlisted = (productId) => (state) =>
  state.wishlist.products.some((p) => p._id === productId);

export default wishlistSlice.reducer;
