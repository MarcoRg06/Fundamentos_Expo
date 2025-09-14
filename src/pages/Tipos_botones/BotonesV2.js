import {
  StatusBar,
  Platform,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
export default function Botones() {
  return (
    <View style={style.mainS}>
      <Text style={style.title}>Botones personalizados</Text>
      {/* Boton grande */}
      <TouchableOpacity style={style.botonGrande}>
        <Text style={style.textoBoton}>Boton Grande</Text>
      </TouchableOpacity>
      {/* Boton grande con icono */}
      <TouchableOpacity style={style.botonIcono}>
        <Ionicons
          name="send"
          size={20}
          color={"#fff"}
          style={style.iconizquierda}
        />
        <Text style={style.textoBoton}>Boton Grande</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[style.botonSombreado, style.sombra]}>
        <Text style={style.textoBoton}>Sombra</Text>
      </TouchableOpacity>
    </View>
  );
}

const style = StyleSheet.create({
  mainS: {
    flex: 1,
    backgroundColor: "#61b8acff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 44,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  textoBoton: {
    color: "#000000ff",
    fontWeight: "bold",
    fontSize: 15,
    textAlign: "center",
  },
  botonGrande: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    marginTop: 10,
    alignSelf: "center",
  },
  botonIcono: {
    backgroundColor: "#2358c9ff",
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 15,
  },
  iconizquierda: {
    marginRight: 10,
  },
  botonSombreado: {
    marginTop: 10,
    backgroundColor: "#f50000ff",
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 15,
  },
  sombra: {
    ...Platform.select({
      android: {
        elevation: 6,
      },
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
    }),
  },
});
