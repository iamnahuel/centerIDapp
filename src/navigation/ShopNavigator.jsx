import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CategoriesScreen from "../screens/shop/CategoriesScreen";
import ProducScreen from "../screens/shop/ProducScreen";
import ProductsScreen from "../screens/shop/ProductsScreen";

const Stack = createNativeStackNavigator();

export default function ShopNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Categoris"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Categoris" component={CategoriesScreen} />
      <Stack.Screen name="Products" component={ProductsScreen} />
      <Stack.Screen name="Product" component={ProducScreen} />
    </Stack.Navigator>
  );
}
