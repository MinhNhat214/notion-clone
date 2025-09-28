import {
  StyleSheet,
  TextInput,
  View,
  ActivityIndicator,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useSearchNoteByTitle } from "@/features/note/hooks/useSearchNoteByTitle";
import { NoteFillList } from "./NoteFillList";

export type Note = {
  _id: string;
  title: string;
  content?: string;
};

export function NoteSearchBar() {
  const { search, loading, error } = useSearchNoteByTitle();
  const [notes, setNotes] = useState<Note[]>([]);
  const [key, setKey] = useState("");
  const userId = useSelector((state: RootState) => state.user._id);

  useEffect(() => {
    if (!userId) return;

    const handler = setTimeout(async () => {
      // if (key.trim().length === 0) {
      //   setNotes([]);
      //   return;
      // }
      const data: Note[] | null = await search(userId, key);
      setNotes(data ?? []);
    }, 400);

    return () => clearTimeout(handler);
  }, [key, userId]);

  if (!userId) {
    return (
      <View style={styles.wrapper}>
        <Text style={{ textAlign: "center", color: "gray" }}>
          Đang tải thông tin user...
        </Text>
      </View>
    );
  }


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"} // iOS thì padding, Android dùng height
      keyboardVerticalOffset={10} // nếu có header thì chỉnh số này cho hợp lý
    >
      <View style={styles.wrapper}>
        {/* List ở trên */}
        <NoteFillList notes={notes} />

        {/* Loading/Error */}
        {loading && (
          <ActivityIndicator
            size="large"
            style={{ position: "absolute", alignSelf: "center" }}
          />
        )}
        {error && <Text style={styles.error}>{error}</Text>}

        {/* Search bar dưới */}
        <View style={styles.searchRow}>
          <View style={styles.searchInput}>
            <FontAwesome name="search" size={20} style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder="Tìm kiếm"
              placeholderTextColor="#ccc"
              value={key}
              onChangeText={setKey}
            />
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    // marginBottom: 10,
    paddingTop: 10,
  },
  searchInput: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    width: "100%",
    paddingHorizontal: 10,
    alignItems: "center",
  },
  searchIcon: {
    color: "#ccc",
    marginRight: 8,
  },
  input: {
    flex: 1,
    borderWidth: 0,
    backgroundColor: "transparent",
    padding: 10,
  },
  error: {
    color: "red",
    padding: 10,
  },
});
