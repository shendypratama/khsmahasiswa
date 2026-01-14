import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function About() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tentang Aplikasi</Text>
      <Text style={styles.text}>
        Mini SIAKAD Mahasiswa adalah aplikasi mobile sederhana untuk memenuhi UAS Pemrograman Mobile.
      </Text>

      <TouchableOpacity style={styles.button} onPress={()=>router.push("/dashboard")}>
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', padding:20, backgroundColor:'#E8F0F7'},
  title:{fontSize:22, fontWeight:'bold', textAlign:'center', marginBottom:15, color:'#1F3C88'},
  text:{fontSize:16, textAlign:'center', marginBottom:20},
  button:{backgroundColor:'#007AFF', padding:15, borderRadius:10},
  buttonText:{color:'#fff', textAlign:'center', fontWeight:'bold'},
});
