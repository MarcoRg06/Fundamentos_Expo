import { TouchableOpacity,Text,Image,Dimensions, StyleSheet, Platform, StatusBar, ScrollView,View} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const {width} = Dimensions.get("window");

export const FormularioV2= () => {
  return (
    <SafeAreaView style={style.mainS}>
      <ScrollView>
        <Text style={style.titulo}>Formulario V2 </Text>

        <View style={style.container}>
          <TouchableOpacity style={style.cerrarBoton}>
            <Ionicons name="close" size={20} color={"#000"} />
          </TouchableOpacity>
          <Image
            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaQ1roXToBKxvaY_h0IG9x5UW1kyczpUNF0g&s",}} style={style.avatar}
          />
          <Text style={style.name}>Marco Rosas</Text>
          <View style={style.infoContainer}>
            <Text style={style.label}>Carrera</Text>
            <Text style={style.info}>ING. SISTEMAS COMPUTACIONALES</Text>
            <Text style={style.label}>Especialidad</Text>
            <Text style={style.info}>Desarrollo de Software</Text>
            <Text style={style.label}>Correo</Text>
            <Text style={style.info}>rosasmarcouriel@gmail.com</Text>
            <Text style={style.label}>Telefono</Text>
            <Text style={style.info}>+52 3329779365</Text>
            <Text style={style.label}>Numero de Control</Text>
            <Text style={style.info}>22620119 </Text>
          </View>

          <TouchableOpacity style={style.botonIcono}>
            <Ionicons
              name="save"
              size={20}
              color={"#fff"}
              style={style.iconizquierda}
            />
            <Text style={style.textoBoton}>Guardar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  mainS: {
    flex: 1,
    backgroundColor: "#e0d2d2ff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 40,
    padding: 1,
  },
  titulo: {
    color: "#000000ff",
    fontFamily: "geomanist-bold",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
    marginBottom:15,
  },
  container:{
    width:'100%',
    backgroundColor:'#f8f6f6ff',
    borderRadius:15,
    padding:20,
    alignItems:'center',
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset:{width:0,height:4},
    shadowRadius:10,
    elevation:5,
  },
  avatar:{
    width:width*0.35,
    height:width*0.35,
    borderRadius:(width*0.35)/2,
   marginBottom:20,
   borderWidth:2,
   borderColor:'#ece3e3ff',

  },
  name:{

    color:'#000000ff',
  fontWeight:'bold',
  fontSize:17,
  marginBottom:10,
  borderRadius:20,
  backgroundColor:'#f1dadaff',
  padding:5,
  },
  infoContainer:{
    width:'100%',
    marginTop:15,
  },
  label:{
      fontWeight:'bold',
  fontSize:13,
  marginBottom:10,
  },
  info:{
  fontSize:13,
  marginBottom:10,
  borderRadius:15,
  backgroundColor:'z#f1dadaff',
  padding:10,
  },
  botonIcono: {
    backgroundColor: "#f16666ff",
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 15,
    width:'100%',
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
  cerrarBoton:{
    position:'absolute',
    top:15,
    right:15,
    zIndex:10,
    borderRadius:30,
    backgroundColor:'#dddcdcff',
    width:30,
    height:30,
    justifyContent:'center',
    alignItems:'center',
    elevation:3,
  }
  
});
