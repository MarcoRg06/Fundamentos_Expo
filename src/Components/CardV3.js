import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function CardV3() {
  return (
    <View style={style.card}>
      <Image
        style={style.img}
        source={{
          uri: "https://th.bing.com/th/id/OIP.ZG4Q7IqmAlpr-fPXoQbdgwHaEK?w=272&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
        }}
      />
      <View style={style.card_contenido}>
        <Text style={style.titulo}>Card con Imagen</Text>
        <Text style={style.contenido}>Contenido del card</Text>
        <TouchableOpacity style={style.botonSombreado}>
          <Text style={style.textBoton}>Sombra</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    // padding: 16,
    margin: 10,
    borderRadius: 10,
    shadowColor: "#000",
    elevation: 4,
    shadowOpacity: 0.5,
    shadowRadius: 4,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 3 },
  },
  card_contenido: {
    padding: 16,
    //    backgroundColor: 'rgba(247, 151, 151, 1)',
  },
  titulo: {
    fontSize: 14,
    marginTop: 5,
    fontWeight: "bold",
  },
  contenido: {
    marginBottom: 12,
    fontSize: 12,
    color: "#000000ff",
  },
  img: {
    width: "100%",
    height: 150,
    // borderRadius:10,
  },
  botonSombreado: {
    marginTop: 10,
    backgroundColor: "#61b8acff",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  textBoton: {
    fontWeight: "bold",
    fontSize: 13,
  },
});
