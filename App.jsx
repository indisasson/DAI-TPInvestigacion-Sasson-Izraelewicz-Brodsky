import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen.jsx';
import { colors } from './src/styles/colors';

/**
 * Componente principal de la aplicación
 * Configura la pantalla principal y el estado de la barra de estado
 */
export default function App() {
  return (
    <View style={styles.container}>
      {/* Configurar la barra de estado para iOS */}
      <StatusBar 
        style="light" 
        backgroundColor={colors.background}
        translucent={false}
      />
      
      {/* Pantalla principal de la aplicación */}
      <HomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
