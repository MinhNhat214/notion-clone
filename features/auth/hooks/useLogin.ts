// src/hooks/useLogin.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { loginApi } from "../services/authApi";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await loginApi(email, password);
      await AsyncStorage.setItem("token", data.token); // lưu sau khi login

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Đăng nhập thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}

// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { loginApi } from "../services/authApi";

// export function useLogin() {
//   const login = async (email: string, password: string) => {
//     const res = await loginApi(email, password); // gọi API
//     if (res?.token) {
//       await AsyncStorage.setItem("token", res.token);
//       return true;
//     }
//     return false;
//   };

//   return { login };
// }
