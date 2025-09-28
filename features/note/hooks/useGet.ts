// import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { get } from "../services/noteApi";

export function useGet(id: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getOne = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await get(id);

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "lấy danh sách note của người dùng thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { getOne, loading, error };
}