import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import Footer from "./src/components/Footer";
import { useState, useEffect } from "react";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { Provider } from "react-redux";
import store from "./src/store";
import MainNavigation from "./src/navigation/MainNavigator";

//se utiliza para esperar que se carguen las fuentes antes de mostrar la app
SplashScreen.preventAutoHideAsync();

export default function App() {


  //se utiliza para cargar las fuentes
  const [loaded, error] = useFonts({
    "Poppins-Black": require("./assets/fonts/Poppins-Black.ttf"),
    "Poppins-Light": require("./assets/fonts/Poppins-Light.ttf"),
  });
  //se utiliza para cargar las fuentes
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);
  if (!loaded && !error) {
    return null;
  }

  return (
    <Provider store={store}>
      <MainNavigation />
      <Footer />
      <StatusBar style="light" />
    </Provider>
  );
}

const styles = StyleSheet.create({});
