import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { instance } from "../../api/axios";

const initialState = {
  product: [],
  loading: false,
};

export const getProduct = createAsyncThunk(
  "/api/getProduct",
  async ({page, limit}: {page: number, limit: number}) => {
    try {
      const res = await instance.get(
        `/api/reviews?page=${page}&limit=${limit}`,
      );
      const data = res.data.product;
      return data;
    } catch (error: any) {
      console.error("Error getting the Product", error.message);
    }
  },
);

export const addProduct = createAsyncThunk(
  "/api/addProduct",
  async (payload: any) => {
    try {
      const res = await instance.post(`/api/reviews`, payload);
      const data = res.data.data;
      return data;
    } catch (error: any) {
      console.error("Error getting the Product", error.message);
    }
  },
);

export const editProduct = createAsyncThunk(
  "/api/editProduct",
  async (payload: any) => {
    try {
      const res = await instance.put(`/api/reviews`, payload);
      const data = res.data.data;
      return data;
    } catch (error: any) {
      console.error("Error getting the Product", error.message);
    }
  },
);

const productSlice = createSlice({
  name: "product",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProduct.pending, (state) => {
      state.loading = false;
    });
    builder.addCase(getProduct.fulfilled, (state, action) => {
      ((state.loading = false), (state.product = action.payload));
    });
    builder.addCase(getProduct.rejected, (state) => {
      state.loading = false;
    });
  },
});

export default productSlice.reducer;
