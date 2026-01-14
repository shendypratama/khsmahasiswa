import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

type Post = { id:number; title:string; body:string };

export default function Announcements() {
  const router = useRouter();
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(json => { setData(json.slice(0,10)); setLoading(false); })
      .catch(()=>setLoading(false));
  }, []);

  if(loading) return <ActivityIndicator size="large" style={{flex:1, justifyContent:'center'}}/>;

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item=>item.id.toString()}
        renderItem={({item})=>(
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.body}</Text>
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
  container:{flex:1, padding:20, backgroundColor:'#E8F0F7'},
  item:{backgroundColor:'#fff', padding:15, borderRadius:10, marginBottom:10, elevation:3},
  title:{fontWeight:'bold', marginBottom:5},
  button:{backgroundColor:'#007AFF', padding:15, borderRadius:10, marginTop:10},
  buttonText:{color:'#fff', textAlign:'center', fontWeight:'bold'},
});
