import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCatalog } from '../../data/catalogApi';

// createAsyncThunk performs the fetch and dispatches pending / fulfilled /
// rejected automatically — handled below in extraReducers.
export const loadCatalog = createAsyncThunk(
  'products/loadCatalog',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCatalog();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
    activeCategory: 'Women',
  },
  reducers: {
    setCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCatalog.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadCatalog.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadCatalog.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Something went wrong loading the catalog.';
      });
  },
});

export const { setCategory } = productsSlice.actions;
export default productsSlice.reducer;

// Selectors
export const selectAllProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectActiveCategory = (state) => state.products.activeCategory;
export const selectVisibleProducts = (state) =>
  state.products.items.filter((p) => p.category === state.products.activeCategory);
