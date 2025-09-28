// import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { getListNotesByUser } from "../services/noteApi";

export function useGetListNotesByUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getList = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getListNotesByUser();

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "lấy danh sách note của người dùng thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { getList, loading, error };
}