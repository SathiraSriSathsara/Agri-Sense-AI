import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MetadataProvider } from './src/context/MetadataContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <MetadataProvider>
        <AppNavigator />
      </MetadataProvider>
    </SafeAreaProvider>
  );
}
