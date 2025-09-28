import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // ✅ import FontAwesome

export function HeaderMessage() {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {/* Chừa khoảng trống bên trái để cân đối */}
        <View style={{ width: 40 }} />

        {/* Title ở giữa */}
        <Text style={styles.title}>Hộp thư đến</Text>

        {/* Icon bên phải */}
        <View style={styles.rightIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <FontAwesome name="sliders" size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <FontAwesome name="ellipsis-h" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    // borderBottomWidth: 0.5,
    // borderBottomColor: "#ddd",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
    flex: 1, // để chiếm không gian giữa
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    width: 70, // cố định để title luôn nằm chính giữa
    justifyContent: "flex-end",
  },
  iconButton: {
    marginLeft: 20,
  },
});
