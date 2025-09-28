import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

type LoginFormProps = {
  onSubmit: (email: string, password: string) => void;
};

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="What is your email?"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Đăng nhập" onPress={() => onSubmit(email, password)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10, width: "80%" },
});
