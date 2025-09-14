import { Text, View, StyleSheet, Platform, StatusBar, ScrollView } from "react-native";
import CardBasico from "../Components/CardBasico";
import CardImg from "../Components/CardImg";
import CardV2 from "../Components/CardV2";
import CardV3 from "../Components/CardV3";

export default function HomePrincipal() {
  return (
    <ScrollView>
    <View style={style.mainS}>
      <Text style={style.title}>Pagina Principal</Text>
      <CardBasico />
      <CardImg />
      <CardV2 />
      <CardV3 />

    </View>
  </ScrollView>  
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
});
