import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./src/pages/home";
import calcutors from "./src/pages/calcs";
import eda_editor from "./src/pages/editor";
import guides from "./src/pages/guides";
import AI_keeper from "./src/pages/lib_keeper";
import library from "./src/pages/library";
import pinouts from "./src/pages/pinouts";
export type RootStack = {
  Home: undefined;
  calcutors: undefined;
  eda_editor: undefined;
  guides: undefined;
  AI_keeper: undefined;
  library: undefined;
  pinouts: undefined;
};
const Stack = createNativeStackNavigator<RootStack>();
export default function App() {
  return (
    // <View style={styles.container}>
    // //   <Text>YOU MAY MARRY MALAK HANY SOME DAY</Text>
    // //   <StatusBar style="auto" />
    // </View>
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="calcutors" component={calcutors} />
        <Stack.Screen name="eda_editor" component={eda_editor} />
        <Stack.Screen name="guides" component={guides} />
        <Stack.Screen name="AI_keeper" component={AI_keeper} />
        <Stack.Screen name="library" component={library} />
        <Stack.Screen name="pinouts" component={pinouts} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
