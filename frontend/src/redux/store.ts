import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/produceSlice";

// 1. Configure the store with reducers
export const store = configureStore({
  reducer: {
    productReducer: productSlice,
  },
});

// 2. Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
