import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import RootScreenPriority from '../screens/PriorityTraining/RootScreenPriority';
import RootScreenGeneral from '../screens/GeneralTraining/RootScreenGeneral';

// 🌟 Import the new Custom Header component
import CustomHeader from '../utils/CustomHeader';
import QuizStartScreen from '../screens/Quiz/QuizStartScreen';

const Tab = createBottomTabNavigator();

const SettingsProfileScreen = () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.text}>Settings & Profile</Text>
  </SafeAreaView >
);

const customHeaderOptions = {
  headerShown: true,
  header: ({ route }) => <CustomHeader title={route.name} />,
};

// --- Navigator ---
const BottomNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Priority') {
            iconName = focused ? 'star' : 'star-outline';
          } else if (route.name === 'General') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else if (route.name === 'Quiz') {
            iconName = focused ? 'book' : 'book-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      })}
    >

      <Tab.Screen name="Priority" component={RootScreenPriority} options={customHeaderOptions} />
      <Tab.Screen name="General" component={RootScreenGeneral} options={customHeaderOptions} />
      <Tab.Screen name="Quiz" component={QuizStartScreen} options={customHeaderOptions} />
      <Tab.Screen name="Settings" component={SettingsProfileScreen} options={customHeaderOptions} />

    </Tab.Navigator>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 22,
    fontWeight: '600',
  },
});

export default BottomNavigator;