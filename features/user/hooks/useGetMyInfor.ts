// import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { getMyInfor } from "../services/userApi";

export function useGetMyInfor() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const get = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getMyInfor();

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "lấy thông tin người dùng thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { get, loading, error };
}