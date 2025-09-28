// // import {
// //   View,
// //   Text,
// //   ActivityIndicator,
// //   StyleSheet,
// //   ScrollView,
// // } from "react-native";
// // import { useLocalSearchParams } from "expo-router";
// // import { useEffect, useState } from "react";
// // import { useGet } from "@/features/note/hooks/useGet";

// // export default function NoteScreen() {
// //   const { noteId } = useLocalSearchParams<{ noteId: string }>();
// //   const { getOne, loading, error } = useGet(noteId);
// //   const [note, setNote] = useState<any>(null);

// //   useEffect(() => {
// //     const fetchNote = async () => {
// //       if (!noteId) return;
// //       const data = await getOne();
// //       setNote(data);
// //     };
// //     fetchNote();
// //   }, [noteId]);

// //   return (
// //     <ScrollView contentContainerStyle={styles.container}>
// //       <Text style={styles.title}>{note?.title}</Text>
// //       <Text style={styles.content}>{note?.content}</Text>
// //     </ScrollView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, paddingTop: "15%", paddingLeft: "10%", backgroundColor: "white"},
// //   title: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
// //   content: { fontSize: 16, color: "#000000ff" },
// //   error: { color: "red", marginTop: 20 },
// // });

// import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
// import { useRouter } from "expo-router";
// import { useEffect, useState } from "react";
// import { useLocalSearchParams } from "expo-router";
// import { useGet } from "@/features/note/hooks/useGet";
// import { FontAwesome } from "@expo/vector-icons";

// export default function NoteScreen() {
//   const { noteId } = useLocalSearchParams<{ noteId: string }>();
//   const { getOne } = useGet(noteId);
//   const [note, setNote] = useState<any>(null);
//   const router = useRouter();

//   useEffect(() => {
//     const fetchNote = async () => {
//       if (!noteId) return;
//       const data = await getOne();
//       setNote(data);
//     };
//     fetchNote();
//   }, [noteId]);

//   return (
//     <View style={styles.wrapper}>
//       {/* Header riêng */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => router.back()}>
//           <FontAwesome name="arrow-left" size={20} color="black" />
//         </TouchableOpacity>
//         {/* <Text style={styles.headerTitle}>Chi tiết ghi chú</Text> */}
//       </View>

//       {/* Nội dung */}
//       <ScrollView contentContainerStyle={styles.container}>
//         <Text style={styles.title}>{note?.title}</Text>
//         <Text style={styles.content}>{note?.content}</Text>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   wrapper: { flex: 1, backgroundColor: "white", paddingTop: "10%", paddingLeft: "4%"},
//   header: {
//     height: 56,
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 12,
//   },
//   headerTitle: {
//     color: "white",
//     fontSize: 24,
//     fontWeight: "bold",
//     marginLeft: 12,
//   },
//   container: { padding: 16 },
//   title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
//   content: { fontSize: 16, color: "#000000ff" },
// });


import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { useGet } from "@/features/note/hooks/useGet";
import { FontAwesome } from "@expo/vector-icons";

export default function NoteScreen() {
  const { noteId, from } = useLocalSearchParams<{
    noteId: string;
    from?: string;
  }>();
  const { getOne } = useGet(noteId);
  const [note, setNote] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchNote = async () => {
      if (!noteId) return;
      const data = await getOne();
      setNote(data);
    };
    fetchNote();
  }, [noteId]);

  const handleBack = () => {
    if (from === "search") {
      router.push("/search"); // hoặc route thật của trang search
    } else {
      router.push("/"); // về trang chủ
    }
  };

  return (
    <View style={styles.wrapper}>
      {/* Header riêng */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack}>
          <FontAwesome name="arrow-left" size={20} color="black" />
        </TouchableOpacity>
      </View>

      {/* Nội dung */}
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{note?.title}</Text>
        <Text style={styles.content}>{note?.content}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: "10%",
    paddingLeft: "4%",
  },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  container: { padding: 16 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  content: { fontSize: 16, color: "#000000ff" },
});
