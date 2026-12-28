import { StyleSheet } from "react-native";
import StatusBar from "expo-status-bar";
import { Text } from "react-native";
import { View } from "react-native";
import { Button } from "react-native";
import { use, useState } from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
const styles = StyleSheet.create({
  container: {
    fontSize: 30,
    flex: 1,
    backgroundColor: "#FFF4D2",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 20,
    fontStyle: "italic",
    color: "#5B1A03",
    fontFamily: "fantasy",
  },
  card_veiwer: {
    // display: "grid",
    gap: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  cards: {
    backgroundColor: "#80426E",
  },
});

export default function Home({ navigation }) {
  //   let [number, setnumber] = useState(1);
  //   function addone() {
  //     setnumber(++number);
  //   }
  //   const [state, setState] = useState("hello");
  //   setState("die!");
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome,what you gonna do ?</Text>
      <View style={styles.card_veiwer}>
        <Button
          title="Electronics Calculaotors"
          color="#EE7022"
          onPress={() => navigation.navigate("calcutors")}
        ></Button>
        <Button
          title="PinOuts"
          color="#EE7022"
          onPress={() => navigation.navigate("pinouts")}
        ></Button>
        <Button
          title="Guides Library"
          color="#EE7022"
          onPress={() => navigation.navigate("library")}
        ></Button>
        <Button
          title="EDA Library"
          color="#EE7022"
          onPress={() => navigation.navigate("library")}
        ></Button>
        <Button
          title="EDA editor"
          color="#EE7022"
          onPress={() => navigation.navigate("eda_editor")}
        ></Button>
        <Button
          title="AI library keeper"
          color="#EE7022"
          onPress={() => navigation.navigate("AI_keeper")}
        ></Button>
        <Button title="DataSheets" color="#EE7022"></Button>
      </View>
    </View>
  );
}
