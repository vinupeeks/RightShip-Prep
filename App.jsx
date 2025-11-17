// App.js
import { enableScreens } from 'react-native-screens';
enableScreens();

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider, useSelector } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { PersistGate } from 'redux-persist/integration/react';
const { default: appStore, persistor } = require('./src/redux/store');
import { ActivityIndicator, View } from 'react-native';
import AuthNavigator from './src/navigation/AuthNavigator';
import StackNavigator from './src/navigation/StackNavigator';
import { Text } from 'react-native/types_generated/index';

// --- Root Component for Navigation Logic ---
const queryClient = new QueryClient();
const RootNavigation = () => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  // const user = useSelector(state => state.auth.user);
  
  const isLoading = false;

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <StackNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

// --- App Wrapper with Redux ---
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={appStore}>
        <PersistGate loading={<ActivityIndicator size="large" />} persistor={persistor}>
          <RootNavigation />
        </PersistGate>
      </Provider>
    </QueryClientProvider>
  );
}
