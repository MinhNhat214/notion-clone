// services/api.ts
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { APIKEY } from "@/configs/API";

const api = axios.create({
  baseURL: APIKEY, // chỉ tới root (ví dụ: http://localhost:5000/api)
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
