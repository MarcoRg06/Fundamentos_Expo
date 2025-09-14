import {
  View,
  Image,
  Text,
  StyleSheet,
  Platform,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { SafeAreaView } from "react-native-safe-area-context";
export const ListaAlumnos = () => {
  return (
    <SafeAreaView style={style.mainS}>
      {/*Inicio de AppBar  */}
      <View style={style.appBar}>
        <Ionicons name="chevron-back" size={20} color={"#000"} />
        <Text style={style.appBarTitle}>Lista de usuarios</Text>
        <View style={{ with: 20 }}> </View>
      </View>
      {/* Cierre de AppBar */}
      {/* Inicion de contenido (Ista de alumnos) */}
      <ScrollView style={{ padding: 16 }}>
        <Text style={style.sectiontitle}>Alumnos de Aplicaciones Moviles</Text>
       {[1,2,3,4,5,6,7].map(() => ( 
        <View style={style.card}>
          <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaQ1roXToBKxvaY_h0IG9x5UW1kyczpUNF0g&s",
            }}
            style={style.avatar}
          />
          <View style={style.cardInfo}>
            <Text style={style.userName}> Marco Rosas</Text>
            <Text style={style.userUserDetails}>
              ING. Sistemas computacionales
            </Text>
            <TouchableOpacity style={style.saveButton}>
              <Text style={style.saveButtonText}> ver mas</Text>
            </TouchableOpacity>
          </View>
        </View>
    ))}
       
        
      </ScrollView>
      {/* Cierra de contenido (lista de alumnos) */}
      {/* Navbar */}
      <View style={style.navbar}>
        <View style={style.navItem}>
            <Ionicons name="home" size={20} color={"#000"} />
            <Text style={style.navText}> Inicio </Text>
        </View>
                <View style={style.navItem}>
            <Ionicons name="settings" size={20} color={"#000"} />
            <Text style={style.navText}> Ajustes </Text>
        </View>
                <View style={style.navItem}>
            <Ionicons name="save" size={20} color={"#000"} />
            <Text style={style.navText}> Guardar </Text>

        </View>
      </View>
      {/* fin del nabvar */}
    </SafeAreaView>
  );
};
const style = StyleSheet.create({
  mainS: {
    flex: 1,
    backgroundColor: "#e0ddd2ff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 44,
  },
  appBar: {
    height: 50,
    width: "100%",
    backgroundColor: "#ddbc7eff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  appBarTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },
  sectiontitle: {
    fontSize: 14,
    fontWeight: "bold",
    padding: 16,
  },
  card: {
    padding: 16,
    flexDirection: "row",
    borderRadius: 16,
    backgroundColor: "#fff",
    elevation: 2,
    marginBottom: 5,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 50,
    borderColor: "#000000ff",
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
  },
  userName: {
   
    fontWeight: "bold",
    fontSize: 17,
    marginBottom: 10,
  },
  userUserDetails: {
    fontWeight: "bold",
    fontSize: 17,
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: "#f8c992ff",
    marginTop: 10,
    padding: 10,
    alignSelf: "flex-end",
    paddingVertical: 6,
    borderRadius: 15,

  },
  saveButtonText: {
    color: "#000000ff",
    fontWeight: "bold",
  },
    navbar: {   
        flexDirection:'row',
        justifyContent:'space-around',
        alignItems:'center',
        height:70,
        backgroundColor:'#ddbc7eff',
        borderTopWidth:1,
    },
    navItem:{
        alignItems:'center',
    },
    navText:{
        fontSize:12,
        color:'#000000ff',
        marginTop:4,
    }
});
