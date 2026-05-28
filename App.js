import React from 'react';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  React.useEffect(() => {
    console.log('✅ App iniciada correctamente');
  }, []);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" translucent={false} />
      <RootNavigator />
    </>
  );
}
