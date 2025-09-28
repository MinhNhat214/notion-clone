import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const checkToken = async () => {
      const savedToken = await AsyncStorage.getItem("token"); //lấy token để check
      setToken(savedToken);
      setLoading(false);
    };
    checkToken();
  }, []);

  return { token, loading };
}
