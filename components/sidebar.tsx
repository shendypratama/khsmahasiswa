import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, usePathname } from "expo-router";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const menu = [
    { label: "Dashboard", icon: "grid", path: "/dashboard" },
    { label: "Profil", icon: "person", path: "/profile" },
    { label: "About", icon: "information-circle", path: "/about" },
    { label: "Announcements", icon: "megaphone", path: "/announcements" },
    { label: "Form Biodata", icon: "document-text", path: "/form" },
    { label: "KHS", icon: "school", path: "/khs" },
    { label: "Manajemen Tugas", icon: "checkbox", path: "/tugas" },
  ];

  return (
    <View style={styles.sidebar}>
      <Text style={styles.logo}>SIAKAD</Text>

      {menu.map((item) => {
        const active = pathname === item.path;

        return (
          <TouchableOpacity
            key={item.path}
            style={[
              styles.menu,
              active && styles.activeMenu,
            ]}
            onPress={() => router.push(item.path as any)}
          >
            <Ionicons
              name={item.icon as any}
              size={18}
              color={active ? "#38BDF8" : "#CBD5E1"}
            />
            <Text
              style={[
                styles.text,
                { color: active ? "#38BDF8" : "#CBD5E1" },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 220,
    backgroundColor: "#0F172A",
    padding: 16,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 24,
  },

  menu: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
  },

  activeMenu: {
    backgroundColor: "#1E293B",
  },

  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});
