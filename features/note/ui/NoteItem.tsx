// import { useState } from "react";
// import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
// import { useRouter } from "expo-router";
// import { FontAwesome } from "@expo/vector-icons";
// import { Note } from "./NoteTree";

// type Props = {
//   note: Note;
//   level: number;
// };

// export function NoteItem({ note, level }: Props) {
//   const [expanded, setExpanded] = useState(false);
//   const hasChildren = note.children && note.children.length > 0;

//   const router = useRouter();

//   const handleRowPress = () => {
//     router.push({
//       pathname: "/note",
//       params: { noteId: note._id },
//     });
//   };

//   return (
//     <View style={{ marginLeft: level * 5}}>
//       {/* Hàng tiêu đề */}
//       <View style={styles.noteRow}>
//         {/* Icon expand/collapse (luôn có) */}
//         <TouchableOpacity onPress={() => setExpanded(!expanded)}>
//           <FontAwesome
//             name={expanded ? "chevron-down" : "chevron-right"}
//             size={11}
//             style={styles.arrow}
//           />
//         </TouchableOpacity>

//         {/* Phần còn lại bấm vào để vào detail */}
//         <TouchableOpacity
//           onPress={handleRowPress}
//           style={{ flex: 1, paddingLeft: 4 }}
//         >
//           <Text style={styles.title}>{note.title}</Text>
//           {/* {note.content && <Text style={styles.content}>{note.content}</Text>} */}
//         </TouchableOpacity>
//       </View>

//       {/* Expand */}
//       {expanded && (
//         <View style={{ marginTop: 4, marginLeft: 20 }}>
//           {hasChildren ? (
//             note.children!.map((child) => (
//               <NoteItem key={child._id} note={child} level={level + 1} />
//             ))
//           ) : (
//             <Text style={styles.noChild}> Không có trang nào bên trong</Text>
//           )}
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   noteRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 9,
//   },
//   arrow: {
//     width: 20,
//     textAlign: "center",
//     color: "#ccc",
//     paddingRight: 10
//   },
//   title: {
//     fontSize: 16,
//   },
//   content: {
//     marginTop: 2,
//     fontSize: 14,
//     color: "#555",
//   },
//   noChild: {
//     fontSize: 16,
//     color: "#999",
//   },
// });



// NoteItem.tsx
import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { Note } from "./NoteTree";

type Props = {
  note: Note;
  level?: number;
  variant?: "tree" | "list"; // tree = trang chủ, list = trang search
};

export function NoteItem({ note, level = 0, variant = "tree" }: Props) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = note.children && note.children.length > 0;
  const router = useRouter();

  const handleRowPress = () => {
    router.push({
      pathname: "/note",
      params: {
        noteId: note._id,
        from: variant === "tree" ? "index" : "search",
      },
    });
  };

  return (
    <View style={{ marginLeft: variant === "tree" ? level * 5 : 0 }}>
      <View style={styles.noteRow}>
        {/* Chỉ hiện nút expand trong tree mode */}
        {variant === "tree" && (
          <TouchableOpacity onPress={() => setExpanded(!expanded)}>
            <FontAwesome
              name={expanded ? "chevron-down" : "chevron-right"}
              size={11}
              style={styles.arrow}
            />
          </TouchableOpacity>
        )}

        {/* Nội dung note */}
        <TouchableOpacity
          onPress={handleRowPress}
          style={{ flex: 1, paddingLeft: variant === "tree" ? 4 : 0 }}
        >
          <Text style={styles.title}>{note.title}</Text>
          {variant === "list" && note.content ? (
            <Text style={styles.content}>{note.content}</Text>
          ) : null}
        </TouchableOpacity>
      </View>

      {/* Render children nếu ở tree mode */}
      {variant === "tree" && expanded && (
        <View style={{ marginTop: 4, marginLeft: 20 }}>
          {hasChildren ? (
            note.children!.map((child) => (
              <NoteItem
                key={child._id}
                note={child}
                level={level + 1}
                variant="tree"
              />
            ))
          ) : (
            <Text style={styles.noChild}>Không có trang nào bên trong</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  noteRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 9,
  },
  arrow: {
    width: 20,
    textAlign: "center",
    color: "#ccc",
    paddingRight: 10,
  },
  title: {
    fontSize: 16,
  },
  content: {
    marginTop: 2,
    fontSize: 14,
    color: "#555",
  },
  noChild: {
    fontSize: 16,
    color: "#999",
  },
});
