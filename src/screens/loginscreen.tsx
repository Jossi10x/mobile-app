import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { router } from 'expo-router';
const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = () => {
    return (
      username.trim() !== '' &&
      email.trim() !== '' &&
      password.trim() !== ''
    );
  };

  const handleLogin = () => {
    if (isFormValid()) {
      router.replace({
        pathname: '/screens/homescreen',
        params: { userName: username },
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.bankName}>NovaBank</Text>
            <Text style={styles.subtitle}>
              Secure Mobile Banking
            </Text>
          </View>

          {/* CARD */}
          <View style={styles.card}>

            <Text style={styles.title}>Welcome Back</Text>

            {/* USERNAME */}
            <Text style={styles.label}>Username</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor="#C9BEFF"
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
            />

            {/* EMAIL */}
            <Text style={styles.label}>Email</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#C9BEFF"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            {/* PASSWORD */}
            <Text style={styles.label}>Password</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#C9BEFF"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                !isFormValid() && styles.loginButtonDisabled
              ]}
              onPress={handleLogin}
              disabled={!isFormValid()}
            >
              <Text style={styles.loginButtonText}>
                Login
              </Text>
            </TouchableOpacity>

            {/* REGISTER */}
            <TouchableOpacity onPress={() => router.push('/screens/registerscreen')}>
              <Text style={styles.registerText}>
                I don't have an account
              </Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#6367FF',
  },

  keyboardContainer: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 30,
    marginTop: 80,
    marginBottom: 40,
  },

  bankName: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  subtitle: {
    color: '#C9BEFF',
    marginTop: 10,
    fontSize: 16,
  },

  card: {
    flex: 1,
    backgroundColor: '#FFFFDB',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 35,
  },

  label: {
    color: '#334155',
    fontSize: 15,
    marginBottom: 10,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#F0EDFF',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    marginBottom: 22,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#C9BEFF',
  },

  loginButton: {
    backgroundColor: '#6367FF',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  loginButtonDisabled: {
    backgroundColor: '#8494FF',
    opacity: 0.6,
  },

  registerText: {
    textAlign: 'center',
    marginTop: 28,
    color: '#C9BEFF',
    fontSize: 15,
    fontWeight: '600',
  },

});