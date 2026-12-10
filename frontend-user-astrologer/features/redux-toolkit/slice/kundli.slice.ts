import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { toast } from "sonner";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";

export type KundliQueryParams = Record<string, string | number | boolean | undefined>;

export interface KundliApiResponse<T = unknown> {
  success?: boolean;
  status?: boolean;
  message?: string;
  data?: T;
}

interface KundliSliceState {
  kundli: unknown;
  planets: unknown;
  houses: unknown;
  lagna: unknown;
  rashi: unknown;
  nakshatra: unknown;
  planetStrength: unknown;
  aspects: unknown;
  yogas: unknown;
  doshas: unknown;
  chart: unknown;

  loadingKundli: boolean;
  loadingPlanets: boolean;
  loadingHouses: boolean;
  loadingLagna: boolean;
  loadingRashi: boolean;
  loadingNakshatra: boolean;
  loadingPlanetStrength: boolean;
  loadingAspects: boolean;
  loadingYogas: boolean;
  loadingDoshas: boolean;
  loadingChart: boolean;

  errorKundli: string | null;
  errorPlanets: string | null;
  errorHouses: string | null;
  errorLagna: string | null;
  errorRashi: string | null;
  errorNakshatra: string | null;
  errorPlanetStrength: string | null;
  errorAspects: string | null;
  errorYogas: string | null;
  errorDoshas: string | null;
  errorChart: string | null;
}

const initialState: KundliSliceState = {
  kundli: null,
  planets: null,
  houses: null,
  lagna: null,
  rashi: null,
  nakshatra: null,
  planetStrength: null,
  aspects: null,
  yogas: null,
  doshas: null,
  chart: null,

  loadingKundli: false,
  loadingPlanets: false,
  loadingHouses: false,
  loadingLagna: false,
  loadingRashi: false,
  loadingNakshatra: false,
  loadingPlanetStrength: false,
  loadingAspects: false,
  loadingYogas: false,
  loadingDoshas: false,
  loadingChart: false,

  errorKundli: null,
  errorPlanets: null,
  errorHouses: null,
  errorLagna: null,
  errorRashi: null,
  errorNakshatra: null,
  errorPlanetStrength: null,
  errorAspects: null,
  errorYogas: null,
  errorDoshas: null,
  errorChart: null,
};

function getErrorMessage(error: unknown, fallback: string): string {
  const err = error as AxiosError<{ message?: string }>;
  return err.response?.data?.message || fallback;
}

export const fetchKundli = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchKundli", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.kundli, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load kundli"));
  }
});

export const fetchPlanets = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchPlanets", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.planets, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load planet positions"));
  }
});

export const fetchHouses = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchHouses", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.houses, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load house details"));
  }
});

export const fetchLagna = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchLagna", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.lagna, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load lagna details"));
  }
});

export const fetchRashi = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchRashi", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.rashi, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load rashi details"));
  }
});

export const fetchNakshatra = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchNakshatra", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.nakshatra, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load nakshatra details"));
  }
});

export const fetchPlanetStrength = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchPlanetStrength", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.planetStrength, { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load planetary strength"));
  }
});

export const fetchAspects = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchAspects", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.aspects, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load planetary aspects"));
  }
});

export const fetchYogas = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchYogas", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.yogas, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load yogas"));
  }
});

export const fetchDoshas = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchDoshas", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.doshas, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load doshas"));
  }
});

export const fetchChart = createAsyncThunk<
  KundliApiResponse<unknown>,
  KundliQueryParams | undefined,
  { rejectValue: string }
>("kundli/fetchChart", async (params, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.get(endPoints.astrology.chart, {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load chart data"));
  }
});

const kundliSlice = createSlice({
  name: "kundli",
  initialState,
  reducers: {
    clearKundliErrors: (state) => {
      state.errorKundli = null;
      state.errorPlanets = null;
      state.errorHouses = null;
      state.errorLagna = null;
      state.errorRashi = null;
      state.errorNakshatra = null;
      state.errorPlanetStrength = null;
      state.errorAspects = null;
      state.errorYogas = null;
      state.errorDoshas = null;
      state.errorChart = null;
    },
    setKundliData: (state, action: PayloadAction<unknown>) => {
      state.kundli = action.payload;
    },
    resetKundliState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Kundli
      .addCase(fetchKundli.pending, (state) => {
        state.loadingKundli = true;
        state.errorKundli = null;
      })
      .addCase(fetchKundli.fulfilled, (state, { payload }) => {
        state.loadingKundli = false;
        state.errorKundli = null;
        state.kundli = payload?.data ?? payload ?? null;
      })
      .addCase(fetchKundli.rejected, (state, action) => {
        state.loadingKundli = false;
        const msg = action.payload || "Failed to load kundli";
        state.errorKundli = msg;
        toast.error(msg);
      })

      // Planets
      .addCase(fetchPlanets.pending, (state) => {
        state.loadingPlanets = true;
        state.errorPlanets = null;
      })
      .addCase(fetchPlanets.fulfilled, (state, { payload }) => {
        state.loadingPlanets = false;
        state.errorPlanets = null;
        state.planets = payload?.data ?? payload ?? null;
      })
      .addCase(fetchPlanets.rejected, (state, action) => {
        state.loadingPlanets = false;
        const msg = action.payload || "Failed to load planet positions";
        state.errorPlanets = msg;
        toast.error(msg);
      })

      // Houses
      .addCase(fetchHouses.pending, (state) => {
        state.loadingHouses = true;
        state.errorHouses = null;
      })
      .addCase(fetchHouses.fulfilled, (state, { payload }) => {
        state.loadingHouses = false;
        state.errorHouses = null;
        state.houses = payload?.data ?? payload ?? null;
      })
      .addCase(fetchHouses.rejected, (state, action) => {
        state.loadingHouses = false;
        const msg = action.payload || "Failed to load house details";
        state.errorHouses = msg;
        toast.error(msg);
      })

      // Lagna
      .addCase(fetchLagna.pending, (state) => {
        state.loadingLagna = true;
        state.errorLagna = null;
      })
      .addCase(fetchLagna.fulfilled, (state, { payload }) => {
        state.loadingLagna = false;
        state.errorLagna = null;
        state.lagna = payload?.data ?? payload ?? null;
      })
      .addCase(fetchLagna.rejected, (state, action) => {
        state.loadingLagna = false;
        const msg = action.payload || "Failed to load lagna details";
        state.errorLagna = msg;
        toast.error(msg);
      })

      // Rashi
      .addCase(fetchRashi.pending, (state) => {
        state.loadingRashi = true;
        state.errorRashi = null;
      })
      .addCase(fetchRashi.fulfilled, (state, { payload }) => {
        state.loadingRashi = false;
        state.errorRashi = null;
        state.rashi = payload?.data ?? payload ?? null;
      })
      .addCase(fetchRashi.rejected, (state, action) => {
        state.loadingRashi = false;
        const msg = action.payload || "Failed to load rashi details";
        state.errorRashi = msg;
        toast.error(msg);
      })

      // Nakshatra
      .addCase(fetchNakshatra.pending, (state) => {
        state.loadingNakshatra = true;
        state.errorNakshatra = null;
      })
      .addCase(fetchNakshatra.fulfilled, (state, { payload }) => {
        state.loadingNakshatra = false;
        state.errorNakshatra = null;
        state.nakshatra = payload?.data ?? payload ?? null;
      })
      .addCase(fetchNakshatra.rejected, (state, action) => {
        state.loadingNakshatra = false;
        const msg = action.payload || "Failed to load nakshatra details";
        state.errorNakshatra = msg;
        toast.error(msg);
      })

      // Planet Strength
      .addCase(fetchPlanetStrength.pending, (state) => {
        state.loadingPlanetStrength = true;
        state.errorPlanetStrength = null;
      })
      .addCase(fetchPlanetStrength.fulfilled, (state, { payload }) => {
        state.loadingPlanetStrength = false;
        state.errorPlanetStrength = null;
        state.planetStrength = payload?.data ?? payload ?? null;
      })
      .addCase(fetchPlanetStrength.rejected, (state, action) => {
        state.loadingPlanetStrength = false;
        const msg = action.payload || "Failed to load planetary strength";
        state.errorPlanetStrength = msg;
        toast.error(msg);
      })

      // Aspects
      .addCase(fetchAspects.pending, (state) => {
        state.loadingAspects = true;
        state.errorAspects = null;
      })
      .addCase(fetchAspects.fulfilled, (state, { payload }) => {
        state.loadingAspects = false;
        state.errorAspects = null;
        state.aspects = payload?.data ?? payload ?? null;
      })
      .addCase(fetchAspects.rejected, (state, action) => {
        state.loadingAspects = false;
        const msg = action.payload || "Failed to load planetary aspects";
        state.errorAspects = msg;
        toast.error(msg);
      })

      // Yogas
      .addCase(fetchYogas.pending, (state) => {
        state.loadingYogas = true;
        state.errorYogas = null;
      })
      .addCase(fetchYogas.fulfilled, (state, { payload }) => {
        state.loadingYogas = false;
        state.errorYogas = null;
        state.yogas = payload?.data ?? payload ?? null;
      })
      .addCase(fetchYogas.rejected, (state, action) => {
        state.loadingYogas = false;
        const msg = action.payload || "Failed to load yogas";
        state.errorYogas = msg;
        toast.error(msg);
      })

      // Doshas
      .addCase(fetchDoshas.pending, (state) => {
        state.loadingDoshas = true;
        state.errorDoshas = null;
      })
      .addCase(fetchDoshas.fulfilled, (state, { payload }) => {
        state.loadingDoshas = false;
        state.errorDoshas = null;
        state.doshas = payload?.data ?? payload ?? null;
      })
      .addCase(fetchDoshas.rejected, (state, action) => {
        state.loadingDoshas = false;
        const msg = action.payload || "Failed to load doshas";
        state.errorDoshas = msg;
        toast.error(msg);
      })

      // Chart
      .addCase(fetchChart.pending, (state) => {
        state.loadingChart = true;
        state.errorChart = null;
      })
      .addCase(fetchChart.fulfilled, (state, { payload }) => {
        state.loadingChart = false;
        state.errorChart = null;
        state.chart = payload?.data ?? payload ?? null;
      })
      .addCase(fetchChart.rejected, (state, action) => {
        state.loadingChart = false;
        const msg = action.payload || "Failed to load chart data";
        state.errorChart = msg;
        toast.error(msg);
      });
  },
});

export const { clearKundliErrors, setKundliData, resetKundliState } = kundliSlice.actions;

export default kundliSlice.reducer;
