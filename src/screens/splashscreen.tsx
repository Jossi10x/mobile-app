import { router } from 'expo-router';
import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const SplashScreen = () => {
  useEffect(() => {
    // Navegar a login después de 3 segundos
    const timer = setTimeout(() => {
      router.replace('/screens/loginscreen');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>
        {/* ICON */}
        <View style={styles.iconContainer}>
          <Image
            source={require('../../src/icons/tarjeta-de-credito.png')}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>

        {/* TITLE */}
        <Text style={styles.title}>NovaBank</Text>
        
        {/* SUBTITLE */}
        <Text style={styles.subtitle}>
          Secure Mobile Banking
        </Text>

        {/* LOADING INDICATOR */}
        <View style={styles.loaderContainer}>
          <ActivityIndicator 
            size="large" 
            color="#FFFFFF" 
          />
          <Text style={styles.loadingText}>
            Iniciando...
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6367FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },

  iconContainer: {
    marginBottom: 40,
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#C9BEFF',
  },

  icon: {
    width: 100,
    height: 100,
    tintColor: '#6367FF',
  },

  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFDB',
    letterSpacing: 2,
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 16,
    color: '#F0EDFF',
    marginBottom: 80,
    letterSpacing: 0.5,
  },
  loaderContainer: {
    alignItems: 'center',
    marginTop: 40,
  },

  loadingText: {
    color: '#FFFFDB',
    marginTop: 15,
    fontSize: 14,
    fontWeight: '500',
  },
});
