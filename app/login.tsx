import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  ViewStyle,
  TextStyle,
  ImageStyle,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const router = useRouter();
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const checkLogin = async () => {
      const isLogin = await AsyncStorage.getItem("isLogin");
      if (isLogin === "true") {
        router.replace("/dashboard");
      }
    };
    checkLogin();
  }, []);

  const handleLogin = async () => {
    if (nim === "232505052" && password === "230205") {
      await AsyncStorage.setItem("isLogin", "true");
      router.replace("/dashboard");
    } else {
      alert("NIM atau Password salah");
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/images/images.jpg")}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Image
              source={require("../assets/images/logouniversitas.jpg")}
              style={styles.logo}
            />

            <Text style={styles.title}>Login Mahasiswa</Text>

            <TextInput
              placeholder="NIM"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
              value={nim}
              onChangeText={setNim}
            />

            <TextInput
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

/* ===================== STYLES ===================== */

type Styles = {
  container: ViewStyle;
  background: ViewStyle;
  overlay: ViewStyle;
  card: ViewStyle;
  logo: ImageStyle;
  title: TextStyle;
  input: TextStyle;
  button: ViewStyle;
  buttonText: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
  },

  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 16,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 22,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },

  logo: {
    width: 120,
    height: 60,
    resizeMode: "contain",
    marginBottom: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F3C88",
    marginBottom: 18,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
    marginBottom: 14,
    backgroundColor: "#F9FAFB",
    fontSize: 14,
  },

  button: {
    width: "100%",
    backgroundColor: "#1F3C88",
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
    textAlign: "center",
  },
});
