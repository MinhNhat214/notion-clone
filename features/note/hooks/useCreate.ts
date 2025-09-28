import { useState } from "react";
import { create } from "../services/noteApi";

export function useCreate(title: string, content: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createOne = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await create(title, content);
      
      return data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Tạo note thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };
  return { createOne, loading, error };
}
