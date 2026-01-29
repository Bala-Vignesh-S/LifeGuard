import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import Dashboard from './src/screens/Dashboard';
import PlaceholderScreen from './src/screens/PlaceholderScreen';
import FallDetectionScreen from './src/screens/FallDetectionScreen';
import SOSScreen from './src/screens/SOSScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';
import ContactsScreen from './src/screens/ContactsScreen';
import SkinCheckScreen from './src/screens/SkinCheckScreen';
import MedicalRecordsScreen from './src/screens/MedicalRecordsScreen';
import GlobalFallDetector from './src/components/GlobalFallDetector';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <GlobalFallDetector />
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Dashboard"
            component={Dashboard}
            options={{ title: 'LifeGuard Dashboard', headerLeft: null }}
          />

          {/* Features */}
          <Stack.Screen name="FallDetection" component={FallDetectionScreen} />
          <Stack.Screen name="SOS" component={SOSScreen} />
          <Stack.Screen name="Contacts" component={ContactsScreen} />
          <Stack.Screen name="Chatbot" component={ChatbotScreen} />
          <Stack.Screen name="SkinCheck" component={SkinCheckScreen} />
          <Stack.Screen name="Records" component={MedicalRecordsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
