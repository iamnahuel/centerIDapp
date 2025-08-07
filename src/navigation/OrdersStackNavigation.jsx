import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OrdersScreen from "../screens/orders/OrdersScreen";
import Header from "../components/Header";

const Stack = createNativeStackNavigator();

export default function OrdersStackNavigator(){
    return(
        <Stack.Navigator
        initialRouteName="Carrito" 
        screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="Carrito" component={OrdersScreen} />  
        </Stack.Navigator>
    );
}
