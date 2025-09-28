// src/screens/HomeScreen.tsx
import { HeaderHome } from "@/components/HeaderHome";
import { NoteTree } from "@/features/note/ui/NoteTree";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <HeaderHome />
      <NoteTree />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    paddingTop: 50,
  },
});
