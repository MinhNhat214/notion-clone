import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { HeaderMessage } from "@/components/HeaderMessage";
import { FontAwesome } from "@expo/vector-icons"; // dùng expo vector icons

export default function MessageScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <HeaderMessage/>
      <View style={styles.container}>
        {/* Icon dấu check xanh */}
        <FontAwesome name="check" size={28} color="#0A84FF" style={styles.icon} />

        {/* Text tiêu đề */}
        <ThemedText style={styles.title}>Bạn đã xem hết</ThemedText>

        {/* Text mô tả */}
        <ThemedText style={styles.description}>
          Bạn sẽ nhận thông báo tại đây khi có lượt @đề cập, hoạt động trang và
          nhiều nội dung khác
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  icon: {
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    lineHeight: 20,
  },
});
