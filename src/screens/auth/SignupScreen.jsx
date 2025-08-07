import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Image
} from "react-native";
import { colors } from "../../global/colors";
import { useEffect, useState } from "react";

const textInputWidth = Dimensions.get("window").width * 0.7;

const SignupScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
         <View style={styles.shield}>
        <Image
          style={{ width: 80, height: 95 }}
          source={require("../../icons/escudo.png")}
        />
      </View>
      <Text style={styles.title}>
        <Image
          style={{ width: 175, height: 25 }}
          source={require("../../icons/centerId.png")}
        />
      </Text>
      </View>
     

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Apellido</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>DNI</Text>
        <TextInput style={styles.input} keyboardType="numeric" />

        <Text style={styles.label}>Correo</Text>
        <TextInput style={styles.input} keyboardType="email-address" />

        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} secureTextEntry />
      </View>

      <TouchableOpacity style={styles.registerButton}>
        <Text style={styles.registerButtonText}>Registrarme</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.cancelText}>Cancelar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.darkBlue, // azul fuerte
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  shield: {
    borderRadius: 5,
    marginBottom: 10,
  },
  shieldText: {
    backgroundColor: "#FFD700",
    color: "#000",
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingVertical: 2,
    fontSize: 16,
  },
  title: {
    fontSize: 32,
    color: colors.white,
    fontWeight: "bold",
  },
  highlight: {
    color: "#FFD700",
  },
  inputContainer: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    color: colors.white,
    marginBottom: 5,
    fontSize: 16,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: colors.white,
    marginBottom: 15,
    color: colors.white,
    fontSize: 16,
    paddingVertical: 5,
  },
  registerButton: {
    backgroundColor: colors.yellow,
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginBottom: 15,
  },
  registerButtonText: {
    color: colors.darkBlue,
    fontSize: 18,
    fontWeight: "bold",
  },
  cancelText: {
    color: colors.white,
    fontSize: 16,
    textDecorationLine: "underline",
  },
});
