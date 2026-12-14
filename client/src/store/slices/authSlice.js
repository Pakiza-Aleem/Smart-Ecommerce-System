// store/slices/authSlice.js - who is logged in, everywhere in the app

import { createSlice } from '@reduxjs/toolkit';

function getSavedUser() {
  const savedUser = localStorage.getItem('ZENTRO_user');
  const savedToken = localStorage.getItem('ZENTRO_token');
  if (!savedUser || !savedToken) {
    localStorage.removeItem('ZENTRO_user');
    localStorage.removeItem('ZENTRO_token');
    return null;
  }

  try {
    const user = JSON.parse(savedUser);
    if (!user || typeof user !== 'object' || !(user.id || user._id)) {
      throw new TypeError('Saved user is invalid');
    }
    return user;
  } catch (error) {
    console.error('Could not restore the saved user session:', error);
    localStorage.removeItem('ZENTRO_user');
    localStorage.removeItem('ZENTRO_token');
    return null;
  }
}

const initialState = {
  user: getSavedUser(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action) {
      const { user, token } = action.payload;
      localStorage.setItem('ZENTRO_token', token);
      localStorage.setItem('ZENTRO_user', JSON.stringify(user));
      state.user = user;
    },
    logout(state) {
      localStorage.removeItem('ZENTRO_token');
      localStorage.removeItem('ZENTRO_user');
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

// selectors
export const selectUser = (state) => state.auth.user;
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin';

export default authSlice.reducer;
