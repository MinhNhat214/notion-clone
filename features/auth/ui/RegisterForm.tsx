import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

type RegisterFormProps = {
  onSubmit: (email: string, password: string, name: string) => void;
};

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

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
      <TextInput
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />
      <Button title="Đăng ký" onPress={() => onSubmit(email, password, name)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10, width: "80%" },
});
