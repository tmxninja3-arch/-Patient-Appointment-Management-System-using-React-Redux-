// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import appointmentsReducer from '../features/appointmentsSlice';
import doctorReducer from '../features/doctorSlice';

// configureStore automatically sets up Redux DevTools and thunk middleware
const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
    doctors: doctorReducer,
  },
});

export default store;