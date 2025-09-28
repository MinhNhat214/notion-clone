// NoteFillList.tsx
import { ScrollView, StyleSheet } from "react-native";
import { Note } from "./NoteTree";
import { NoteItem } from "./NoteItem";

type Props = {
  notes: Note[];
};

export function NoteFillList({ notes }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {notes.map((note) => (
        <NoteItem key={note._id} note={note} level={0} variant="list"/>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
    paddingHorizontal: 8,
  },
});
