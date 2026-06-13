import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { recipesApi } from "../../api/recipesApi";

export const fetchRecipes = createAsyncThunk("recipes/fetchRecipes", async (params = {}) => {
  return recipesApi.list(params);
});

export const fetchRecipeAreas = createAsyncThunk("recipes/fetchAreas", async () => {
  return recipesApi.areas();
});

export const fetchRecipeCategories = createAsyncThunk("recipes/fetchCategories", async () => {
  return recipesApi.categories();
});

export const fetchTodayRecipes = createAsyncThunk("recipes/fetchToday", async (limit = 8) => {
  return recipesApi.today(limit);
});

const initialState = {
  items: [],
  searchResults: [],
  areas: [],
  categories: [],
  today: [],
  loading: false,
  error: null,
};

const recipesSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    clearRecipeSearch: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        if (action.meta.arg?.query || action.meta.arg?.category || action.meta.arg?.area) {
          state.searchResults = action.payload;
        } else {
          state.items = action.payload;
        }
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchRecipeAreas.fulfilled, (state, action) => {
        state.areas = action.payload;
      })
      .addCase(fetchRecipeCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchTodayRecipes.fulfilled, (state, action) => {
        state.today = action.payload;
      });
  },
});

export const { clearRecipeSearch } = recipesSlice.actions;
export const selectRecipes = (state) => state.recipes.items;
export const selectRecipeSearchResults = (state) => state.recipes.searchResults;
export const selectRecipeAreas = (state) => state.recipes.areas;
export const selectRecipeCategories = (state) => state.recipes.categories;
export const selectTodayRecipes = (state) => state.recipes.today;
export const selectRecipesLoading = (state) => state.recipes.loading;

export default recipesSlice.reducer;
