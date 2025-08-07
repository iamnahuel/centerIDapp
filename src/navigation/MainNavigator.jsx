import { NavigationContainer } from "@react-navigation/native";
import AuthNavigator from "./AuthNavigator";
import Header from "../components/Header";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useGetProfilePictureQuery } from "../services/user/userApi";
import { setProfilePicture, setUser } from "../features/shop/userSlice";
import MenuNavigator from "./MenuNavigator";
import { initSessionTable, getSession } from "../db";
import { ActivityIndicator, View } from "react-native";
import { colors } from "../global/colors";


export default function MainNavigation() {
  const userEmail = useSelector((state) => state.userReducer.userEmail);
  const localId = useSelector((state) => state.userReducer.localId);
  const [checkingSession, setCheckingSession] = useState(true);


  const dispatch = useDispatch();
  const {
    data: profilePicture,
    isLoading,
    error,
  } = useGetProfilePictureQuery(localId);

  //crea funcion async, inicia la bd y la tabla o las crea si no hay, estos se utiliza para persistir la sesion iniciada
  useEffect(() => {
    const bootstrap = async () => {
      await initSessionTable();
      const session = await getSession(); //si hay una sesion en SQLite
      if (session) {
        dispatch(setUser({ email: session.email, localId: session.localId }));
      }
      setCheckingSession(false);
    };

    bootstrap();
  }, []);

  useEffect(() => {
    if (profilePicture) {
      dispatch(setProfilePicture(profilePicture.image));
    }
  }, [profilePicture]);

  if (checkingSession) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={colors.darkBlue} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {userEmail ? (
        <>
          <Header name={userEmail} /> <MenuNavigator />
        </>
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
