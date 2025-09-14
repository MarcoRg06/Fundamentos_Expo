import { StatusBar } from 'expo-status-bar';
import { StyleSheet,Text,Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
        


export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <Image style={{width:150, height:150, borderRadius:60}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaQ1roXToBKxvaY_h0IG9x5UW1kyczpUNF0g&s'}} />
      <Text style={styles.h1}>Bienvenidos</Text>
      <Text style={styles.h2}>a la clase de parrafos</Text>
      <Text style={styles.h3}>de la materia de desarrollo de aplicaciones moviles</Text>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00b3ff',
  },
  holamundo: {
  fontSize: 20,
  borderRadius: 30,
  backgroundColor: '#fff',
  padding: 15,
  }
});
