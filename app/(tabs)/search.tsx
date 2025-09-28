// src/screens/HomeScreen.tsx
import { HeaderHome } from "@/components/HeaderHome";
import { NoteSearchBar } from "@/features/note/ui/NoteSearchBar";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <HeaderHome />
      {/* <NoteList /> */}
      <NoteSearchBar />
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
