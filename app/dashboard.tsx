import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import { useTheme } from "../app/context/ThemeContext";

export default function Dashboard() {
  const router = useRouter();
  const { theme } = useTheme();
  const [showSidebar, setShowSidebar] = useState(true);

  const bgColor = theme === "light" ? "#F1F5F9" : "#020617";
  const cardBg = theme === "light" ? "#FFFFFF" : "#0F172A";
  const textColor = theme === "light" ? "#020617" : "#FFFFFF";

  // 🔐 AUTH GUARD
  useEffect(() => {
    const checkLogin = async () => {
      const isLogin = await AsyncStorage.getItem("isLogin");
      if (!isLogin) router.replace("/login");
    };
    checkLogin();
  }, []);

  return (
    <View style={styles.wrapper}>
      {/* HEADER ATAS (SELALU FULL, TIDAK PERNAH TERTUTUP) */}
      <Header onToggleSidebar={() => setShowSidebar(!showSidebar)} />

      {/* AREA DASHBOARD */}
      <View style={styles.body}>
        {/* SIDEBAR (HILANG DARI LAYOUT SAAT DI TOGGLE) */}
        {showSidebar && <Sidebar />}

        {/* CONTENT */}
        <ScrollView
          style={[styles.content, { backgroundColor: bgColor }]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Dashboard</Text>

          {/* DATA MAHASISWA */}
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <Text style={styles.sectionTitle}>Data Mahasiswa</Text>

            {[
              ["Nama", "SHENDY PRATAMA SOLIHIN"],
              ["NIM", "232505052"],
              ["Program Studi", "S1 Sistem Informasi"],
              ["Semester", "5 (Lima)"],
              ["Tahun Akademik", "2024 / 2025"],
            ].map(([label, value]) => (
              <View key={label} style={styles.tableRow}>
                <Text style={styles.tableLabel}>{label}</Text>
                <Text style={styles.tableColon}>:</Text>
                <Text style={[styles.tableValue, { color: textColor }]}>
                  {value}
                </Text>
              </View>
            ))}
          </View>

          {/* GRAFIK IP */}
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <Text style={styles.sectionTitle}>Grafik Indeks Prestasi</Text>
            <View style={styles.chartBox}>
              <Text style={styles.chartTitle}>IP Semester 1 – 5</Text>
            </View>
          </View>

          {/* KALENDER AKADEMIK */}
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <Text style={styles.sectionTitle}>Kalender Akademik</Text>

            {[
              ["Tahun Akademik", "2024 / 2025"],
              ["Pengisian KRS", "1 – 10 Desember 2025"],
              ["UTS", "5 – 10 Januari 2026"],
              ["UAS", "20 – 25 Januari 2026"],
              ["Pengumuman Nilai", "30 Januari 2026"],
            ].map(([label, value]) => (
              <View key={label} style={styles.tableRow}>
                <Text style={styles.tableLabel}>{label}</Text>
                <Text style={styles.tableColon}>:</Text>
                <Text style={styles.tableValue}>{value}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },

  body: {
    flex: 1,
    flexDirection: "row",
  },

  content: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 14,
  },

  tableRow: {
    flexDirection: "row",
    marginBottom: 8,
  },

  tableLabel: {
    width: 150,
    fontSize: 13,
    color: "#64748B",
  },

  tableColon: {
    width: 10,
    color: "#64748B",
  },

  tableValue: {
    flex: 1,
    fontSize: 13,
    fontWeight: "500",
  },

  chartBox: {
    height: 160,
    borderRadius: 8,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },

  chartTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
});
