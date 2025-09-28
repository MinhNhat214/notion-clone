import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { clearUser } from "@/features/user/userSlice";
export function useLogout() {
  const router = useRouter();
  const dispatch = useDispatch();
  const logout = async () => {
    await AsyncStorage.removeItem("token");
    dispatch(clearUser());
    router.replace("/login");
  };

  return { logout };
}
