import { View,Text, StyleSheet,Image} from "react-native"; 

   
export default function CardImg() {
  return (
    <View style={style.card}>
        <Image style={style.img} source={{uri:'https://th.bing.com/th/id/OIP.ZG4Q7IqmAlpr-fPXoQbdgwHaEK?w=272&h=180&c=7&r=0&o=7&pid=1.7&rm=3'}}/>
      <Text style={style.titulo}>Card con Imagen</Text>
      <Text style={style.contenido}>Contenido del card</Text>
    </View>
  );
}

const style = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    margin: 10,
    borderRadius: 10,
    shadowColor: "#000",
    elevation: 4,
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  titulo: {
    fontSize: 14,
    marginTop:5,
    fontWeight: "bold",
  },
  contenido: {
    marginTop: 4,
  },
  img:{
    width:'100%',
    height:150,
borderRadius:10,}

});
