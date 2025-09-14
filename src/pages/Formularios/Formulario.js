import { TouchableOpacity,Text, StyleSheet, Platform, StatusBar,TextInput} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
export const Formulario = () => {
  return (
    <SafeAreaView style={style.mainS}> 
 
      <Text style={style.titulo}>REGISTRO DE ALUMNOS</Text>
    <Text style={style.label}> Nombre:</Text>
    <TextInput style={style.input} placeholder="Escribe tu nombre"/>
    <Text style={style.label}> Carrera:</Text>
    <TextInput editable={true} style={style.input} placeholder="Escribe tu Carrera"/>
    
    <Text style={style.label}> Descripcion:</Text>
    <TextInput multiline={true} style={[style.input,style.textArea]} placeholder="Describe tu personalidad"/>
     <Text style={style.label}> Correo Electronico:</Text>
    <TextInput style={style.input} placeholder="Escribe el correo electronico" keyboardType="email-address"/>
     <Text style={style.label}> Contrasena:</Text>
    <TextInput style={style.input} placeholder="*  *  *  *  *  *  *" secureTextEntry/>
     <Text style={style.label}> Telefono:</Text>
    <TextInput style={style.input} placeholder="+52 - - -  - - -  - -  - -" keyboardType="phone-pad"/>
     <TouchableOpacity style={style.botonIcono}>
        <Ionicons
          name="send"
          size={20}
          color={"#fff"}
          style={style.iconizquierda}
        />
        <Text style={style.textoBoton}>Boton Grande</Text>
      </TouchableOpacity>
    </SafeAreaView>
    

  );
};

const style = StyleSheet.create({
  mainS: {
    flex: 1,
    backgroundColor: "#fffefeff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 44,
    padding: 16,
  },
  titulo: {
    color: "#000000ff",
    fontFamily: "geomanist-bold",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
    input: {
    borderWidth: 1,
    borderColor: "#e7babaff",
    borderRadius: 10,
    },
    textArea: {
    height: 100,
    textAlignVertical: "top",
    padding: 10,
    },
     botonIcono: {
    backgroundColor: "#f16666ff",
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
  textoBoton: {
    color: "#000000ff",
    fontWeight: "bold",
    fontSize: 15,
    textAlign: "center",
  },
});
