import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { toast } from "sonner";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";

export type DashaQueryParams = Record<string, string | number | boolean | undefined>;

export interface DashaSummaryData {
  currentMahadasha?: unknown;
  currentAntardasha?: unknown;
  currentPratyantardasha?: unknown;
  [key: string]: unknown;
}

export interface DashaApiResponse<T = unknown> {
  success?: boolean;
  status?: boolean;
  message?: string;
  data?: T;
}

interface DashaSliceState {
  summary: DashaSummaryData | null;
  antardasha: unknown;
  pratyantardasha: unknown;
  fullDasha: unknown;

  loadingSummary: boolean;
  loadingAntardasha: boolean;
  loadingPratyantardasha: boolean;
  loadingFullDasha: boolean;

  errorSummary: string | null;
  errorAntardasha: string | null;
  errorPratyantardasha: string | null;
  errorFullDasha: string | null;
}

const initialState: DashaSliceState = {
  summary: null,
  antardasha: null,
  pratyantardasha: null,
  fullDasha: null,

  loadingSummary: false,
  loadingAntardasha: false,
  loadingPratyantardasha: false,
  loadingFullDasha: false,

  errorSummary: null,
  errorAntardasha: null,
  errorPratyantardasha: null,
  errorFullDasha: null,
};

function getErrorMessage(error: unknown, fallback: string): string {
  const err = error as AxiosError<{ message?: string }>;
  return err.response?.data?.message || fallback;
}

export const fetchDashaSummary = createAsyncThunk<
  DashaApiResponse<DashaSummaryData>,
  DashaQueryParams | undefined,
  { rejectValue: string }
>("dasha/fetchSummary", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.dashaSummary, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load dasha summary"));
  }
});

export const fetchAntardasha = createAsyncThunk<
  DashaApiResponse<unknown>,
  DashaQueryParams | undefined,
  { rejectValue: string }
>("dasha/fetchAntardasha", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.antardasha, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load antardasha"));
  }
});

export const fetchPratyantardasha = createAsyncThunk<
  DashaApiResponse<unknown>,
  DashaQueryParams | undefined,
  { rejectValue: string }
>("dasha/fetchPratyantardasha", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.pratyantardasha, { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load pratyantardasha"));
  }
});

export const fetchFullDasha = createAsyncThunk<
  DashaApiResponse<unknown>,
  DashaQueryParams | undefined,
  { rejectValue: string }
>("dasha/fetchFullDasha", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.fullDasha, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load full dasha"));
  }
});

const dashaSlice = createSlice({
  name: "dasha",
  initialState,
  reducers: {
    clearDashaErrors: (state) => {
      state.errorSummary = null;
      state.errorAntardasha = null;
      state.errorPratyantardasha = null;
      state.errorFullDasha = null;
    },
    setDashaSummary: (state, action: PayloadAction<DashaSummaryData | null>) => {
      state.summary = action.payload;
    },
    resetDashaState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Summary
      .addCase(fetchDashaSummary.pending, (state) => {
        state.loadingSummary = true;
        state.errorSummary = null;
      })
      .addCase(fetchDashaSummary.fulfilled, (state, { payload }) => {
        state.loadingSummary = false;
        state.errorSummary = null;
        state.summary = (payload?.data ?? payload ?? null) as DashaSummaryData | null;
      })
      .addCase(fetchDashaSummary.rejected, (state, action) => {
        state.loadingSummary = false;
        const msg = action.payload || "Failed to load dasha summary";
        state.errorSummary = msg;
        toast.error(msg);
      })

      // Antardasha
      .addCase(fetchAntardasha.pending, (state) => {
        state.loadingAntardasha = true;
        state.errorAntardasha = null;
      })
      .addCase(fetchAntardasha.fulfilled, (state, { payload }) => {
        state.loadingAntardasha = false;
        state.errorAntardasha = null;
        state.antardasha = payload?.data ?? payload ?? null;
      })
      .addCase(fetchAntardasha.rejected, (state, action) => {
        state.loadingAntardasha = false;
        const msg = action.payload || "Failed to load antardasha";
        state.errorAntardasha = msg;
        toast.error(msg);
      })

      // Pratyantardasha
      .addCase(fetchPratyantardasha.pending, (state) => {
        state.loadingPratyantardasha = true;
        state.errorPratyantardasha = null;
      })
      .addCase(fetchPratyantardasha.fulfilled, (state, { payload }) => {
        state.loadingPratyantardasha = false;
        state.errorPratyantardasha = null;
        state.pratyantardasha = payload?.data ?? payload ?? null;
      })
      .addCase(fetchPratyantardasha.rejected, (state, action) => {
        state.loadingPratyantardasha = false;
        const msg = action.payload || "Failed to load pratyantardasha";
        state.errorPratyantardasha = msg;
        toast.error(msg);
      })

      // Full Dasha
      .addCase(fetchFullDasha.pending, (state) => {
        state.loadingFullDasha = true;
        state.errorFullDasha = null;
      })
      .addCase(fetchFullDasha.fulfilled, (state, { payload }) => {
        state.loadingFullDasha = false;
        state.errorFullDasha = null;
        state.fullDasha = payload?.data ?? payload ?? null;
      })
      .addCase(fetchFullDasha.rejected, (state, action) => {
        state.loadingFullDasha = false;
        const msg = action.payload || "Failed to load full dasha";
        state.errorFullDasha = msg;
        toast.error(msg);
      });
  },
});

export const { clearDashaErrors, setDashaSummary, resetDashaState } = dashaSlice.actions;

export default dashaSlice.reducer;
