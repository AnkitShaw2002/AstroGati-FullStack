// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// import { AxiosError } from "axios";
// // import {

// // } from "";

// import { toast } from "sonner";
// import AxiosInstance from "@/services/axios/axiosInstance";
// import { endPoints } from "@/services/endpoints/endpoints";

// export const saveGuestDob = createAsyncThunk<
//     saveGuestDobResponse,
//     saveGuestDobFormValues,
//     { rejectValue: string }
// >("auth/register", async (data: saveGuestDobFormValues, { rejectWithValue }) => {
//     try {
//         const response = await AxiosInstance.post(endPoints.guest.saveDOB, data);
//         return response.data;
//     } catch (error) {
//         const err = error as AxiosError<{ message: string }>;
//         return rejectWithValue(err.response?.data?.message || "Login failed");
//     }
// });
