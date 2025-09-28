import { useState } from "react";
import { searchNoteByTitle } from "../services/noteApi";

export function useSearchNoteByTitle() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async (userId: string, key: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await searchNoteByTitle(userId, key);

      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "tìm kiếm note thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { search, loading, error };
}
