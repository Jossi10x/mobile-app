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

import { Picker } from '@react-native-picker/picker';
import { router } from 'expo-router';

const RegisterScreen = () => {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobilePhone, setMobilePhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [country, setCountry] = useState('');

  const countries = [
    'United States',
    'Canada',
    'Mexico',
    'Colombia',
    'Argentina',
    'Brazil',
    'Chile',
    'Spain',
    'France',
    'Germany',
    'Italy',
    'United Kingdom',
    'Japan',
    'China',
    'India',
    'Australia',
  ];

  const isFormValid = () => {
    return (
      firstName.trim() !== '' &&
      lastName.trim() !== '' &&
      mobilePhone.trim() !== '' &&
      address.trim() !== '' &&
      email.trim() !== '' &&
      password.trim() !== '' &&
      confirmPassword.trim() !== '' &&
      country.trim() !== ''
    );
  };

  const handleSignUp = () => {
    if (isFormValid()) {
      router.replace('/screens/loginscreen');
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
              Create your secure account
            </Text>
          </View>

          {/* CARD */}
          <View style={styles.card}>

            <Text style={styles.title}>Register</Text>

          {/* FIRST NAME */}
          <Text style={styles.label}>First Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your first name"
            placeholderTextColor="#C9BEFF"
            value={firstName}
            onChangeText={setFirstName}
          />

          {/* LAST NAME */}
          <Text style={styles.label}>Last Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your last name"
            placeholderTextColor="#C9BEFF"
            value={lastName}
            onChangeText={setLastName}
          />

          {/* MOBILE PHONE */}
          <Text style={styles.label}>Mobile Phone</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your mobile phone"
            placeholderTextColor="#C9BEFF"
            keyboardType="phone-pad"
            value={mobilePhone}
            onChangeText={setMobilePhone}
          />

          {/* COUNTRY */}
          <Text style={styles.label}>Country</Text>

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={country}
              onValueChange={(itemValue) => setCountry(itemValue)}
              style={styles.picker}
              itemStyle={styles.pickerItem}
              mode="dropdown"
            >
              <Picker.Item label="Select a country" value="" />

              {countries.map((item, index) => (
                <Picker.Item
                  key={index}
                  label={item}
                  value={item}
                />
              ))}
            </Picker>
          </View>


          {/* ADDRESS */}
          <Text style={styles.label}>Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            placeholderTextColor="#C9BEFF"
            value={address}
            onChangeText={setAddress}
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

          {/* CONFIRM PASSWORD */}
          <Text style={styles.label}>Confirm Password</Text>

          <TextInput
            style={styles.input}
            placeholder="Confirm your password"
            placeholderTextColor="#C9BEFF"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          
          {/* SIGN UP BUTTON */}
          <TouchableOpacity
            style={[
              styles.signUpButton,
              !isFormValid() && styles.signUpButtonDisabled
            ]}
            onPress={handleSignUp}
            disabled={!isFormValid()}
          >
            <Text style={styles.signUpButtonText}>
              Sign Up
            </Text>
          </TouchableOpacity>


          {/* LOGIN LINK */}
          <TouchableOpacity
            onPress={() => router.push('/screens/loginscreen')}
          >
            <Text style={styles.loginText}>
              I already have an account
            </Text>
          </TouchableOpacity>

        </View>
     

      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;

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
    marginTop: 60,
    marginBottom: 30,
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
    backgroundColor: '#FFFFDB',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    paddingBottom: 50,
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

  pickerContainer: {
    backgroundColor: '#F0EDFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#C9BEFF',
    marginBottom: 22,
    overflow: 'hidden',
    height: 58,
    justifyContent: 'center',
  },

  picker: {
    height: 58,
    width: '100%',
    color: '#0F172A',
  },

  pickerItem: {
    color: '#0F172A',
    fontSize: 16,
  },

  signUpButton: {
    backgroundColor: '#6367FF',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  signUpButtonDisabled: {
    backgroundColor: '#8494FF',
    opacity: 0.6,
  },


  loginText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#C9BEFF',
    fontSize: 15,
    fontWeight: '600',
  },

});