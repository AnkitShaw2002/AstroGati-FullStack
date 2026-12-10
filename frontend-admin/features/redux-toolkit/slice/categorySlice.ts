import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";
import { unwrapList, PAGE_SIZE } from "@/features/api/adminApi";
import type { Entity, PageResult } from "@/features/typescript/admin.type";

type CategoryState = { items: Entity[]; total: number; loading: boolean; error: string | null; readOnlyFallback: boolean };
const initialState: CategoryState = { items: [], total: 0, loading: false, error: null, readOnlyFallback: false };
const messageOf = (error: unknown, endpoint: string) => {
  const responseError = error as AxiosError<{ message?: string }>;
  const detail = responseError.response?.data?.message || responseError.message || "Request failed";
  return `${endpoint}: ${detail}`;
};
const pageLocally = (result: PageResult<Entity>, page: number): PageResult<Entity> => ({
  ...result,
  items: result.items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  page,
  limit: PAGE_SIZE,
});

export const fetchCategories = createAsyncThunk<PageResult<Entity> & { readOnlyFallback: boolean }, { page: number }, { rejectValue: string }>("categories/list", async ({ page }, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.adminCategory.getCategories, { params: { page, limit: PAGE_SIZE } });
    return { ...pageLocally(unwrapList<Entity>(response.data, 1, PAGE_SIZE), page), readOnlyFallback: false };
  } catch (adminError) {
    const status = (adminError as AxiosError).response?.status;
    if (status === 401 || status === 403) {
      return rejectWithValue(messageOf(adminError, `GET ${endPoints.adminCategory.getCategories}`));
    }
    try {
      const response = await AxiosInstance.get(endPoints.userCategory.getActiveCategories, { params: { page, limit: PAGE_SIZE } });
      const result = pageLocally(unwrapList<Entity>(response.data, 1, PAGE_SIZE), page);
      return { ...result, readOnlyFallback: true };
    } catch {
      return rejectWithValue(messageOf(adminError, `GET ${endPoints.adminCategory.getCategories}`));
    }
  }
});
export const saveCategory = createAsyncThunk<void, { id?: string; data: Record<string, unknown> }, { rejectValue: string }>("categories/save", async ({ id, data }, { rejectWithValue }) => {
  try {
    const payload = data;
    if (id) await AxiosInstance.put(endPoints.adminCategory.updateCategory(id), payload);
    else await AxiosInstance.post(endPoints.adminCategory.addCategory, payload);
  } catch (error) { return rejectWithValue(messageOf(error, id ? `PUT ${endPoints.adminCategory.updateCategory(id)}` : `POST ${endPoints.adminCategory.addCategory}`)); }
});
export const deleteCategory = createAsyncThunk<void, string, { rejectValue: string }>("categories/delete", async (id, { rejectWithValue }) => {
  try { await AxiosInstance.delete(endPoints.adminCategory.deleteCategory(id)); }
  catch (error) { return rejectWithValue(messageOf(error, `DELETE ${endPoints.adminCategory.deleteCategory(id)}`)); }
});

const categorySlice = createSlice({
  name: "categories", initialState, reducers: {}, extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.items; state.total = action.payload.total; state.readOnlyFallback = action.payload.readOnlyFallback; })
      .addCase(fetchCategories.rejected, (state, action) => { state.loading = false; state.readOnlyFallback = false; state.error = action.payload || action.error.message || "Could not load categories"; })
      .addCase(saveCategory.fulfilled, (state) => { state.error = null; })
      .addCase(saveCategory.rejected, (state, action) => { state.error = action.payload || action.error.message || "Could not save category"; })
      .addCase(deleteCategory.fulfilled, (state) => { state.error = null; })
      .addCase(deleteCategory.rejected, (state, action) => { state.error = action.payload || action.error.message || "Could not delete category"; });
  },
});
export default categorySlice.reducer;
