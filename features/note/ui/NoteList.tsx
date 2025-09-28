// import { useEffect, useState } from "react";
// import { StyleSheet, Text, ActivityIndicator, ScrollView } from "react-native";
// import { useGetListNotesByUser } from "@/features/note/hooks/useGetListNotesByUser";
// import { NoteItem } from "./NoteItem";

// export type Note = {
//   _id: string;
//   title: string;
//   content?: string;
//   parent_id?: string | null;
//   children?: Note[];
// };

// export function NoteList() {
//   const { getList, loading, error } = useGetListNotesByUser();
//   const [tree, setTree] = useState<Note[]>([]);

//   useEffect(() => {
//     const fetchNotes = async () => {
//       const data: Note[] = await getList();
//       if (data) setTree(data); // ✅ API đã trả tree
//     };
//     fetchNotes();
//   }, []);

//   if (loading) return <ActivityIndicator size="large" />;
//   if (error) return <Text style={styles.error}>{error}</Text>;

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {tree.map((note) => (
//         <NoteItem key={note._id} note={note} level={0} />
//       ))}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 10,
//   },
//   error: {
//     color: "red",
//     padding: 10,
//   },
// });

