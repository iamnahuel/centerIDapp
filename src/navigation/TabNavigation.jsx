import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ShopNavigator from "./ShopNavigator";
import CartStackNavigator from "./CartsStackNavigation";
import OrdersStackNavigator from "./OrdersStackNavigation";
import Icon from "react-native-vector-icons/Feather";
import ProfileStackNavigator from "./ProfileStackNavigator";
import { colors } from "../global/colors";
import { useSelector } from "react-redux";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  const cartItems = useSelector((state) => state.cartReducer.cartItems);
  const order = useSelector((state) => state.cartReducer.order);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Shop"
        component={ShopNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon
              name="shopping-bag"
              size={30}
              color={focused ? colors.darkBlue : colors.darkGray}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon
              name="shopping-cart"
              size={30}
              color={focused ? colors.darkBlue : colors.darkGray}
            />
          ),
          tabBarBadge: cartItems.length > 0 ? cartItems.length : null,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon
              name="dollar-sign"
              size={32}
              color={focused ? colors.darkBlue : colors.darkGray}
            />
          ),
          tabBarBadge: order.length > 0 ? order.length : null,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon
              name="user"
              size={32}
              color={focused ? colors.darkBlue : colors.darkGray}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
