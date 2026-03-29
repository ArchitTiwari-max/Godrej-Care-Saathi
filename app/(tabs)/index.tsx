import HomeScreen from './home';
import SellServicePlansScreen from './sell-service-plans';
import CustomerDetailsScreen from './customer-details';
import CustomerSummaryScreen from './customer-summary';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function Tabs() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="SellServicePlans" component={SellServicePlansScreen} />
      <Stack.Screen name="CustomerDetails" component={CustomerDetailsScreen} />
      <Stack.Screen name="CustomerSummary" component={CustomerSummaryScreen} />
    </Stack.Navigator>
  );
}

type RootStackParamList = {
  Home: undefined;
  SellServicePlans: undefined;
  CustomerDetails: undefined;
  CustomerSummary: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
