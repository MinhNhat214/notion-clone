import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { useGetMyInfor } from "@/features/user/hooks/useGetMyInfor";
import { ProfileModal } from "./ProfileModal";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setUser } from "@/features/user/userSlice";
import { FontAwesome } from "@expo/vector-icons"; // ✅ import FontAwesome

export function HeaderHome() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user); // lấy user từ redux
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { get } = useGetMyInfor();

  useEffect(() => {
    async function fetchData() {
      const data = await get();
      if (data) {
        dispatch(setUser(data));
      }
    }
    // console.log(user)
    fetchData();
  }, []);
  const firstLetter = user?.name?.[0]?.toUpperCase() ?? "";
  const toggleModal = () => setIsModalVisible(!isModalVisible);

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={toggleModal}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{firstLetter}</Text>
          </View>
          <Text style={styles.title}>
            {user?.name ?? "..."}
            {"'s Notion  "}
            <FontAwesome name="chevron-down" size={10}/>
          </Text>
        </View>
      </TouchableOpacity>

      <ProfileModal
        isVisible={isModalVisible}
        onClose={toggleModal}
        user={user}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fff" },
  headerRow: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 5,
    backgroundColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  avatarText: { color: "#000", fontWeight: "bold", fontSize: 16 },
  title: { fontSize: 18, fontWeight: "bold" },
});
