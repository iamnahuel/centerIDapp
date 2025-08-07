import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CartScreen from "../screens/cart/CartScreen";
import Header from "../components/Header";

const Stack = createNativeStackNavigator();

export default function CartStackNavigator(){
    return(
        <Stack.Navigator
        initialRouteName="Carrito" 
       screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="Carrito" component={CartScreen} />  
        </Stack.Navigator>
    );
}
