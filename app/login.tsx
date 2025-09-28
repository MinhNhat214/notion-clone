// import { useLogin } from "@/features/auth/hooks/useLogin";
// import { useRouter } from "expo-router";
// import { useState } from "react";
// import { Button, StyleSheet, Text, TextInput, View } from "react-native";
// export default function LoginScreen() {
//   const router = useRouter();
//   const { login, loading, error } = useLogin();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     // console.log("token: ", email, password);
//     const res = await login(email, password);
//     // console.log("token: ", res);

//     if (!res?.token) {
//       alert("Đăng nhập thất bại!");
//       return;
//     }
//     // ✅ server trả về token
//     // const token = res.token;
//     // console.log("token: ", token);
//     router.replace("/(tabs)"); // replace để vào tabs, không cho quay lại login
//   };

//   return (
//     <View style={styles.container}>
//       <TextInput placeholder="What is your email?" onChangeText={setEmail} />
//       <TextInput placeholder="Your password" onChangeText={setPassword} />

//       <Text style={styles.title}>Đăng nhập</Text>
//       <Button title="Đăng nhập" onPress={handleLogin} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: "center", justifyContent: "center" },
//   title: { fontSize: 24, marginBottom: 20 },
// });

import { useLogin } from "@/features/auth/hooks/useLogin";
import { useRouter, Link } from "expo-router";
import { View, Text, StyleSheet, Button } from "react-native";
import { LoginForm } from "@/features/auth/ui/LoginForm";
export default function LoginPage() {
  const router = useRouter();
  const { login, loading, error } = useLogin();

  const handleSubmit = async (email: string, password: string) => {
    const res = await login(email, password);

    if (!res?.token) {
      alert("Đăng nhập thất bại!");
      return;
    }

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>
      <LoginForm onSubmit={handleSubmit} />
      {/* {error && <Text style={{ color: "red" }}>{error.message}</Text>} */}
      {loading && <Text>Loading...</Text>}
      <View
        style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}
      >
        <Text>Bạn chưa có tài khoản? </Text>
        <Link href="/register" style={{ color: "blue" }}>
          Đăng ký
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
