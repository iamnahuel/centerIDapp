import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Switch,
} from "react-native";
import { colors } from "../../global/colors";
import { useEffect, useState } from "react";
import { useLoginMutation } from "../../services/shop/auth/authApi";
import { setUser } from "../../features/shop/userSlice";
import { useDispatch } from "react-redux";
import { saveSession, clearSession } from "../../db";

const textInputWidth = Dimensions.get("window").width * 0.7;

const LoginScreen = ({ navigation, route }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [triggerLogin, result] = useLoginMutation();
  const dispatch = useDispatch();
  const [persistSession, setPersistSession] = useState(false);

  const onsubmit = () => {
    triggerLogin({ email, password });
  };

  useEffect(() => {
    const saveLoginSession = async () => {
      if (result.status === "fulfilled") {
        try {
          const { localId, email } = result.data;

          if (persistSession) {
            await saveSession(localId, email);
          } else {
            await clearSession();
          }
          dispatch(setUser({ localId, email }));
        } catch (error) {
          console.log("Error al guardar sesión:", error);
        }
      } else if (result.status === "rejected") {
        console.log(
          "No se pudo iniciar sesion, hubo un error al iniciar sesión"
        );
      }
    };
    saveLoginSession();
  }, [result]);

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
        <Text style={styles.label}>Correo:</Text>
        <TextInput
          style={styles.input}
          keyboardType="email-address"
          onChangeText={(text) => setEmail(text)}
          placeholderTextColor={colors.white}
        />
        <Text style={styles.label}>Password:</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          onChangeText={(text) => setPassword(text)}
          placeholderTextColor={colors.white}
        />
      </View>
      <TouchableOpacity style={styles.loginButton}>
        <Pressable style={styles.btn} onPress={onsubmit}>
          <Text style={styles.loginButtonText}>Login</Text>
        </Pressable>
      </TouchableOpacity>

      <View style={styles.mantenerSecion}>
        <Text style={{ color: colors.white }}>¿Mantener sesión iniciada?</Text>
        <Switch
          onValueChange={() => setPersistSession(!persistSession)}
          value={persistSession}
          trackColor={{ false: "#767577", true: colors.yellow }}
        />
      </View>

      <TouchableOpacity>
        <Pressable onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.registerText}>Registrarme</Text>
        </Pressable>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default LoginScreen;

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
    marginBottom: 40,
  },
  shield: {
    borderWidth: 2,
    borderColor: colors.darkBlue,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 5,
    marginBottom: 10,
  },
  shieldText: {
    backgroundColor: colors.yellow, // amarillo
    color: "#000",
    fontWeight: "bold",
    paddingHorizontal: 10,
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
    marginBottom: 20,
    color: colors.white,
    fontSize: 16,
    paddingVertical: 5,
  },
  loginButton: {
    backgroundColor: colors.yellow,
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  loginButtonText: {
    color: colors.darkBlue,
    fontSize: 18,
    fontWeight: "bold",
  },
  registerText: {
    color: colors.white,
    fontSize: 16,
    textDecorationLine: "underline",
  },
  mantenerSecion: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
});
