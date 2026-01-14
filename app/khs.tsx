import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { ref, onValue } from "firebase/database";
import { db } from "./firebase";

type KhsItem = {
  semester: string;
  matkul: string;
  nilai: string;
  ip: number;
};

export default function KhsScreen() {
  const router = useRouter();
  const [data, setData] = useState<KhsItem[]>([]);

  useEffect(() => {
    const khsRef = ref(db, "khs");

    const unsubscribe = onValue(khsRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        const arr = Object.values(val) as KhsItem[];
        setData(arr);
      } else {
        setData([]);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kartu Hasil Studi</Text>

      <View style={styles.header}>
        <Text style={[styles.headerText,{flex:1}]}>Semester</Text>
        <Text style={[styles.headerText,{flex:2}]}>Mata Kuliah</Text>
        <Text style={[styles.headerText,{flex:1}]}>Nilai</Text>
        <Text style={[styles.headerText,{flex:1}]}>IP</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(_,i)=>String(i)}
        renderItem={({item})=>(
          <View style={styles.row}>
            <Text style={[styles.cell,{flex:1}]}>{item.semester}</Text>
            <Text style={[styles.cell,{flex:2}]}>{item.matkul}</Text>
            <Text style={[styles.cell,{flex:1}]}>{item.nilai}</Text>
            <Text style={[styles.cell,{flex:1}]}>{item.ip}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.button} onPress={()=>router.push("/dashboard")}>
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:16,backgroundColor:'#E8F0F7'},
  title:{fontSize:22,fontWeight:'bold',textAlign:'center',color:'#007AFF',marginBottom:10},
  header:{flexDirection:'row',backgroundColor:'#E5E7EB',padding:10,borderRadius:8},
  headerText:{fontWeight:'bold',color:'#007AFF'},
  row:{flexDirection:'row',backgroundColor:'#fff',padding:10,marginTop:4},
  cell:{color:'#111827'},
  button:{backgroundColor:'#007AFF',padding:15,borderRadius:10,marginTop:10},
  buttonText:{color:'#fff',textAlign:'center',fontWeight:'bold'}
});
