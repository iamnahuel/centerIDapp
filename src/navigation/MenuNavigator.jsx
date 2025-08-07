import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigation from "./TabNavigation";

import { HomeScreen, Proximo } from "../screens";

const Stack = createNativeStackNavigator();

export default function MenuNavigator(){
    return(
        <Stack.Navigator
        initialRouteName="Menu" 
        screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="Menu" component={HomeScreen} />
            <Stack.Screen name="Shop" component={TabNavigation} />
            <Stack.Screen name="Nex" component={Proximo} />
            
        </Stack.Navigator>
    );
}