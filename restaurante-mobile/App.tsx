import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import HomeScreen from "./src/screens/HomeScreen";
import OrdersScreen from "./src/screens/OrdersScreen";
import order_itemScreen from "./src/screens/order_itemScreen";

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Orders: undefined;
  order_item: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Menú" }} />
        <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: "Orders" }} />
        <Stack.Screen name="order_item" component={order_itemScreen} options={{ title: "order_item" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}