import { StatusBar,Platform, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import  Ionicons  from "@expo/vector-icons/Ionicons";
export default function Botones() {
  return (
    <View style={style.mainS}>
        <Text style= {style.h1}>Botones</Text>
        {/* boton 1 */}
        <TouchableOpacity style={style.botonBasico}>
            <Text style={style.text}>Boton 1</Text>
        </TouchableOpacity>
        {/*boton 2*/}
        <TouchableOpacity style={style.botonIcono}>
            <Ionicons name="person" size={20} style={style.iconB}/>
            <Text style={style.text}>Boton  Icono</Text>
        </TouchableOpacity>
        <TouchableOpacity style={style.botonIcono}>
            <Ionicons name="home" size={20} style={style.iconB}/>
            <Text style={style.text}>Boton  home</Text>
        </TouchableOpacity>
    </View>
  );
}

const style = StyleSheet.create({
mainS:{
    flex:1,
    backgroundColor:'#61b8acff',
     paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
    padding:16
},
h1:{
    fontSize:25,
    fontWeight:'bold',
},
botonBasico:{
    backgroundColor:'#fff',
    padding:12,
    borderRadius:10,
    marginTop:10,
    marginBottom:10,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
},
text:{
    color:'#000',
    textAlign:'center',
    fontWeight:'bold',
},
botonIcono:{
backgroundColor:'#fff',
fontSize:30,
padding:12,
borderRadius:10,
marginTop:10,
marginBottom:10,
flexDirection:'row',
alignItems:'center',
justifyContent: 'center',
},

inconB:{
    color:'#f50000ff',
    marginRight:6,

}



});