import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  id: 0,
  message: '',
  type: 'success',
  actionLabel: '',
  actionTo: '',
  actionState: null,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    showNotification(state, action) {
      state.id += 1;
      state.message = action.payload.message;
      state.type = action.payload.type || 'success';
      state.actionLabel = action.payload.actionLabel || '';
      state.actionTo = action.payload.actionTo || '';
      state.actionState = action.payload.actionState || null;
    },
    clearNotification(state, action) {
      if (action.payload === state.id) {
        state.message = '';
        state.actionLabel = '';
        state.actionTo = '';
        state.actionState = null;
      }
    },
  },
});

export const { showNotification, clearNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
