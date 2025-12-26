import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/context/AuthContext';
import { IssueProvider } from './src/context/IssueContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <IssueProvider>
          <StatusBar style="light" />
          <AppNavigator />
        </IssueProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

