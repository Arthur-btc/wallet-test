import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';

import { NewCard } from '../screens/cards/new-card';
import { Home } from 'src/screens/home';
import { Cards } from 'src/screens/cards';


type AppNavigationProps = {
  Home: undefined;
  NewCard: undefined;
  Cards: undefined;
};

export type AppNavigationRouteProps = NativeStackNavigationProp<AppNavigationProps>

const Stack = createNativeStackNavigator<AppNavigationProps>();

export default function AppRoutes() {
  return (
    <Stack.Navigator id={undefined} initialRouteName="Home" screenOptions={{ headerShown: false, animation: 'none' }}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="NewCard" component={NewCard} />
      <Stack.Screen name="Cards" component={Cards} />
    </Stack.Navigator>
  );
}