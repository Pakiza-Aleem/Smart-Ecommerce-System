import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  id: 0,
  message: '',
  type: 'success',
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    showNotification(state, action) {
      state.id += 1;
      state.message = action.payload.message;
      state.type = action.payload.type || 'success';
    },
    clearNotification(state, action) {
      if (action.payload === state.id) state.message = '';
    },
  },
});

export const { showNotification, clearNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
