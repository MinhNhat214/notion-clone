import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Modal from "react-native-modal";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { FontAwesome } from "@expo/vector-icons";

type ProfileModalProps = {
  isVisible: boolean;
  onClose: () => void;
  user: { name?: string; email?: string } | null;
};

export function ProfileModal({ isVisible, onClose, user }: ProfileModalProps) {
  const firstLetter = user?.name?.[0]?.toUpperCase() ?? "";
  const { logout } = useLogout();

  const handleLogout = () => {
    logout(); // xóa token + reset redux
    onClose(); // đóng modal
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.bottomModal}
    >
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Tài khoản</Text>
        <Text style={styles.emailText}>{user?.email ?? ""}</Text>

        <View style={styles.profileModalRow}>
          <View style={styles.itemRow}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarTextLarge}>{firstLetter}</Text>
            </View>
            <View>
              <Text style={styles.nameText}>
                {user?.name ?? "..."}
                {"'s Notion"}
              </Text>
              <Text>{"Gói miễn phí"}</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileModalRow}>
          <TouchableOpacity onPress={handleLogout} style={{flexDirection: "row"}}>
            <FontAwesome name="times-circle" size={16}/>
            <Text> Đăng xuất</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  bottomModal: { justifyContent: "flex-end", margin: 0 },
  modalContent: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    minHeight: "50%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  itemRow: { flexDirection: "row", alignItems: "center" },
  avatarLarge: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  avatarTextLarge: { fontSize: 22, fontWeight: "bold", color: "#838383ff" },
  nameText: { fontSize: 18, fontWeight: "bold" },
  emailText: { fontSize: 14, color: "#666", paddingTop: 5, paddingBottom: 5 },
  profileModalRow: {
    width: "100%",
    padding: 5,
    marginTop: 10,
    backgroundColor: "#ccc",
  }
});
