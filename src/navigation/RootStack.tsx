import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';
import MovieDetailsScreen from '../screens/MovieDetailsScreen';
import PersonScreen from '../screens/PersonScreen';
import MoodScreen from '../screens/MoodScreen';
import SwipeScreen from '../screens/SwipeScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
      <Stack.Screen name="PersonDetails" component={PersonScreen} />
      <Stack.Screen name="MoodScreen" component={MoodScreen} />
      <Stack.Screen name="SwipeScreen" component={SwipeScreen} />
    </Stack.Navigator>
  );
}