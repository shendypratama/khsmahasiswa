import { View, Text, StyleSheet, Image, TouchableOpacity, Platform } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Profile() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);

  /* ===============================
     LOAD FOTO SAAT HALAMAN DIBUKA
  ================================ */
  useEffect(() => {
    const loadImage = async () => {
      const savedImage = await AsyncStorage.getItem("profileImage");
      if (savedImage) setImage(savedImage);
    };
    loadImage();
  }, []);

  /* ===============================
     PERMISSION KAMERA (HP ONLY)
  ================================ */
  const requestCameraPermission = async () => {
    if (Platform.OS === "web") return false;

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Izin kamera diperlukan");
      return false;
    }
    return true;
  };

  /* ===============================
     AMBIL FOTO DARI KAMERA
  ================================ */
  const pickFromCamera = async () => {
    // ❌ Web / Laptop tidak punya kamera
    if (Platform.OS === "web") {
      alert("Kamera tidak tersedia di browser, gunakan galeri");
      pickFromGallery();
      return;
    }

    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);
      await AsyncStorage.setItem("profileImage", uri);
    }
  };

  /* ===============================
     PILIH DARI GALERI
  ================================ */
  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);
      await AsyncStorage.setItem("profileImage", uri);
    }
  };

  return (
    <View style={styles.container}>
      {/* FOTO PROFILE */}
      <Image
        source={
          image
            ? { uri: image }
            : require("../assets/images/fotoku.jpg")
        }
        style={styles.avatar}
      />

      {/* BUTTON FOTO */}
      <TouchableOpacity style={styles.smallBtn} onPress={pickFromCamera}>
        <Text style={styles.smallText}>Ambil dari Kamera</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.smallBtn} onPress={pickFromGallery}>
        <Text style={styles.smallText}>Pilih dari Galeri</Text>
      </TouchableOpacity>

      {/* DATA DIRI */}
      <Text style={styles.label}>Nama</Text>
      <Text style={styles.value}>Shendy Pratama Solihin</Text>

      <Text style={styles.label}>NIM</Text>
      <Text style={styles.value}>232505052</Text>

      <Text style={styles.label}>Program Studi</Text>
      <Text style={styles.value}>Sistem Informasi</Text>

      {/* BACK */}
      <TouchableOpacity style={styles.button} onPress={() => router.push("/dashboard")}>
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ===============================
   STYLE
================================ */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F0F7",
    alignItems: "center",
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#4A90E2",
    marginBottom: 15,
  },
  smallBtn: {
    backgroundColor: "#6C757D",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    width: "100%",
  },
  smallText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  label: {
    fontSize: 14,
    color: "#888",
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F3C88",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
