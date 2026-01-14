import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../app/context/ThemeContext";

type Props = {
  onToggleSidebar: () => void;
};

export default function Header({ onToggleSidebar }: Props) {
  const { theme, toggleTheme } = useTheme(); // ✅ TAMBAH toggleTheme

  const bg = theme === "light" ? "#FFFFFF" : "#020617";
  const text = theme === "light" ? "#0F172A" : "#FFFFFF";

  const logout = async () => {
    await AsyncStorage.removeItem("isLogin");
    window.location.href = "/login";
  };

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      
      {/* KIRI */}
      <View style={styles.left}>
        <TouchableOpacity onPress={onToggleSidebar}>
          <Ionicons name="menu" size={24} color={text} />
        </TouchableOpacity>
        <Text style={[styles.logo, { color: text }]}>Mini SIAKAD</Text>
      </View>

      {/* KANAN */}
      <View style={styles.right}> {/* ✅ WRAP */}
        
        {/* THEME TOGGLE */}
        <TouchableOpacity onPress={toggleTheme}>
          <Ionicons
            name={theme === "light" ? "moon" : "sunny"}
            size={22}
            color={theme === "light" ? "#0F172A" : "#FACC15"}
          />
        </TouchableOpacity>

        {/* USER */}
        <TouchableOpacity style={styles.user} onPress={logout}>
          <Ionicons name="person-circle" size={28} color={text} />
          <Text style={[styles.name, { color: text }]}>SHENDY</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  right: {              // ✅ TAMBAHAN KECIL
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  logo: {
    fontSize: 16,
    fontWeight: "700",
  },

  user: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
  },
});
