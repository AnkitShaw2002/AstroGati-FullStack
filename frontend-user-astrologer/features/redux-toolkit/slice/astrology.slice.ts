import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { toast } from "sonner";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";

export interface BirthPlace {
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface BirthDetailsPayload {
  dateOfBirth: string;
  timeOfBirth: string;
  city: string;
  state: string;
  country: string;
  latitude: number | string;
  longitude: number | string;
  timezone: number | string;
  gender?: string;
}

export interface AstrologyProfile {
  _id?: string;
  user?:
    | string
    | {
        _id?: string;
        id?: string;
        name?: string;
        email?: string;
      };
  dateOfBirth: string;
  timeOfBirth: string;
  timezone: number;
  birthPlace: BirthPlace;
  gender?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AstrologyApiResponse<T> {
  success?: boolean;
  status?: boolean;
  message?: string;
  data?: T;
}

interface AstrologySliceState {
  profile: AstrologyProfile | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  notFound: boolean;
}

const initialState: AstrologySliceState = {
  profile: null,
  loading: false,
  saving: false,
  error: null,
  notFound: false,
};

export const fetchBirthDetails = createAsyncThunk<
  AstrologyApiResponse<AstrologyProfile>,
  void,
  { rejectValue: { message: string; status?: number } }
>("astrology/getBirthDetails", async (_, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.getDOBDetails);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    return rejectWithValue({
      message: err.response?.data?.message || "Failed to fetch birth details",
      status: err.response?.status,
    });
  }
});

export const saveBirthDetails = createAsyncThunk<
  AstrologyApiResponse<AstrologyProfile>,
  BirthDetailsPayload,
  { rejectValue: string }
>("astrology/saveBirthDetails", async (payload, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.post(endPoints.astrology.saveDOB, payload);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    return rejectWithValue(err.response?.data?.message || "Failed to save birth details");
  }
});

const astrologySlice = createSlice({
  name: "astrology",
  initialState,
  reducers: {
    clearAstrologyError: (state) => {
      state.error = null;
    },
    setAstrologyProfile: (state, action: PayloadAction<AstrologyProfile | null>) => {
      state.profile = action.payload;
      state.notFound = !action.payload;
    },
    resetAstrologyState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // GET /birth-details
      .addCase(fetchBirthDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBirthDetails.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.error = null;
        state.notFound = false;
        state.profile = payload?.data ?? null;
      })
      .addCase(fetchBirthDetails.rejected, (state, action) => {
        state.loading = false;
        const status = action.payload?.status;
        const message =
          action.payload?.message || action.error.message || "Failed to fetch birth details";

        if (status === 404) {
          state.profile = null;
          state.notFound = true;
          state.error = null;
        } else {
          state.error = message;
          toast.error(message);
        }
      })

      // POST /birth-details (create or update)
      .addCase(saveBirthDetails.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(saveBirthDetails.fulfilled, (state, { payload }) => {
        state.saving = false;
        state.error = null;
        state.notFound = false;
        if (payload?.data) {
          state.profile = payload.data;
        }
        toast.success(payload?.message || "Birth details saved successfully");
      })
      .addCase(saveBirthDetails.rejected, (state, action) => {
        state.saving = false;
        const message = action.payload || action.error.message || "Failed to save birth details";
        state.error = message;
        toast.error(message);
      });
  },
});

export const { clearAstrologyError, setAstrologyProfile, resetAstrologyState } =
  astrologySlice.actions;

export default astrologySlice.reducer;
