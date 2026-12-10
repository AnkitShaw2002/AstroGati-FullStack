import axios from "axios";
import { getCookie } from "cookies-next";

export const BaseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const AxiosInstance = axios.create({
  baseURL: BaseURL,

  withCredentials: true,
});

AxiosInstance.interceptors.request.use(
  function (config) {
    const token = getCookie("token");
    if (typeof token === "string" && token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

AxiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
export default AxiosInstance;














