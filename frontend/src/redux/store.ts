import { configureStore } from '@reduxjs/toolkit'
import  cartSlice  from './cartSlice';
import  userSlice  from './authSlice';

 const store = configureStore({
  reducer: {
    cartSlice: cartSlice,
    userSlice: userSlice
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store;

