// import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { getTreeNotesByUser } from "../services/noteApi";

export function useGetTreeNotesByUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getTree = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getTreeNotesByUser();

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "lấy cây note của người dùng thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { getTree, loading, error };
}