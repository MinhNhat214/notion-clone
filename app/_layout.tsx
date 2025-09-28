import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native"; //dùng để quản lý theme (Dark / Light).
import { useFonts } from "expo-font"; //font
import { Stack, router } from "expo-router"; //expo-router: cung cấp Stack, Tabs,… dựa trên cấu trúc folder app/.
import { StatusBar } from "expo-status-bar"; //StatusBar: chỉnh màu status bar trên điện thoại.
import "react-native-reanimated"; //react-native-reanimated: để hỗ trợ animation mượt hơn.
import { useAuth } from "../features/auth/hooks/useAuth";
import { useColorScheme } from "@/hooks/useColorScheme"; //: custom hook kiểm tra app đang ở dark mode hay light mode.
import { useEffect } from "react";

export default function RootLayout() {
  const colorScheme = useColorScheme(); //light || dark
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  }); //loaded = true sau khi load font xong
  const { token, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!token) {
        router.replace("/login");
      } else {
        router.replace("/(tabs)");
      }
    }
  }, [loading, token]);

  if (!loaded) {
    return null;
  }
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        {/* // đưa Dark/Light theme xuống toàn app. */}
        {/* định nghĩa navigation stack cho toàn bộ app: */}
        <Stack>
          <Stack.Screen name="login" options={{ headerShown: false }} />

          {/* name="(tabs)": load thư mục app/(tabs)/_layout.tsx → đây chính là bottom tab navigator. */}
          {/* headerShown: false → ẩn header trên top. */}
          {/* Khi app mở, Stack sẽ load screen "(tabs)". */}
          <Stack.Screen name="register" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

          {/* name="+not-found": load màn hình app/+not-found.tsx khi route không hợp lệ. */}
          <Stack.Screen name="+not-found" />
        </Stack>
        {/* tự động đổi màu status bar theo theme. */}
        <StatusBar style="auto" />
      </ThemeProvider>
  );
}
