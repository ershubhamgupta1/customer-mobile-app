import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './contexts/AuthContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
          <AppNavigator />
          {/* <StatusBar style="auto" /> */}
      </AuthProvider>
    </SafeAreaProvider>
  );
}
