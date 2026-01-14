import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

type Tugas = {
  id: string;
  judul: string;
};

export default function TugasScreen() {
  const router = useRouter();
  const [tugas, setTugas] = useState<Tugas[]>([]);
  const [judul, setJudul] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editJudul, setEditJudul] = useState("");

  // LOAD DATA
  useEffect(() => {
    loadTugas();
  }, []);

  const loadTugas = async () => {
    const data = await AsyncStorage.getItem("tugas");
    if (data) setTugas(JSON.parse(data));
  };

  const saveTugas = async (data: Tugas[]) => {
    setTugas(data);
    await AsyncStorage.setItem("tugas", JSON.stringify(data));
  };

  // CREATE
  const tambahTugas = async () => {
    if (!judul) return;

    const dataBaru = [
      ...tugas,
      { id: Date.now().toString(), judul },
    ];

    await saveTugas(dataBaru);
    setJudul("");
  };

  // DELETE
  const hapusTugas = async (id: string) => {
    const dataBaru = tugas.filter((item) => item.id !== id);
    await saveTugas(dataBaru);
  };

  // UPDATE
  const simpanEdit = async () => {
    const dataBaru = tugas.map((item) =>
      item.id === editId ? { ...item, judul: editJudul } : item
    );
    await saveTugas(dataBaru);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manajemen Tugas</Text>

      <TextInput
        placeholder="Nama Tugas"
        style={styles.input}
        value={judul}
        onChangeText={setJudul}
      />

      <TouchableOpacity style={styles.button} onPress={tambahTugas}>
        <Text style={styles.buttonText}>Tambah</Text>
      </TouchableOpacity>

      <FlatList
        data={tugas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.judul}</Text>

            <View style={{ flexDirection: "row" }}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => {
                  setEditId(item.id);
                  setEditJudul(item.judul);
                  setModalVisible(true);
                }}
              >
                <Text style={{ color: "#fff" }}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => hapusTugas(item.id)}
              >
                <Text style={{ color: "#fff" }}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/dashboard")}
      >
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>

      {/* MODAL EDIT */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Edit Tugas</Text>

            <TextInput
              style={styles.input}
              value={editJudul}
              onChangeText={setEditJudul}
            />

            <TouchableOpacity style={styles.button} onPress={simpanEdit}>
              <Text style={styles.buttonText}>Simpan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#E8F0F7" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 15 },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginBottom: 10 },
  button: { backgroundColor: "#007AFF", padding: 15, borderRadius: 10, marginBottom: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  editBtn: { backgroundColor: "#F59E0B", padding: 8, borderRadius: 6, marginRight: 5 },
  deleteBtn: { backgroundColor: "#EF4444", padding: 8, borderRadius: 6 },
  backButton: { backgroundColor: "#6C757D", padding: 15, borderRadius: 10, marginTop: 10 },
  modal: { flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalBox: { backgroundColor: "#fff", padding: 20, borderRadius: 10, margin: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
});
