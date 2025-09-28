
import { useRegister } from "@/features/auth/hooks/useRegister";
import { useRouter, Link } from "expo-router";
import { View, Text, StyleSheet, Button } from "react-native";
import { RegisterForm } from "@/features/auth/ui/RegisterForm";
export default function RegisterPage() {
  const router = useRouter();
  const { register, loading, error } = useRegister();

  const handleSubmit = async (email: string, password: string, name: string) => {
    const res = await register(email, password, name);

    if (!res?.token) {
      alert("Đăng ký thất bại!");
      return;
    }

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng ký</Text>
      <RegisterForm onSubmit={handleSubmit} />
      {/* {error && <Text style={{ color: "red" }}>{error.message}</Text>} */}
      {loading && <Text>Loading...</Text>}
      <View
        style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}
      >
        <Text>Bạn đã có tài khoản? </Text>
        <Link href="/login" style={{ color: "blue" }}>
          Đăng nhập
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
