import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Form() {
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [aktif, setAktif] = useState(false);
  const [setuju, setSetuju] = useState(false);

  const handleSubmit = () => {
    if (!nama.trim()) {
      Alert.alert("Validasi", "Nama wajib diisi");
      return;
    }

    if (!setuju) {
      Alert.alert("Validasi", "Anda harus menyetujui data");
      return;
    }

    router.push({
      pathname: "/result",
      params: {
        nama,
        aktif: String(aktif),
        setuju: String(setuju),
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Form Biodata</Text>

      <TextInput
        placeholder="Nama"
        style={styles.input}
        value={nama}
        onChangeText={setNama}
      />

      <View style={styles.row}>
        <Text>Status Aktif</Text>
        <Switch value={aktif} onValueChange={setAktif} />
      </View>

      <TouchableOpacity style={styles.row} onPress={() => setSetuju(!setuju)}>
        <View style={[styles.checkbox, setuju && styles.checked]} />
        <Text>Saya menyetujui data</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/dashboard")}
      >
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#E8F0F7" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    marginRight: 10,
  },
  checked: {
    backgroundColor: "#007AFF",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  backButton: {
    backgroundColor: "#6C757D",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
