// src/hooks/useLogin.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { registerApi } from "../services/authApi";

export function useRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (email: string, password: string, name: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await registerApi(email, password, name);
      await AsyncStorage.setItem("token", data.token); // lưu sau khi register -> login

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Đăng ký thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}