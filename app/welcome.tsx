import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      
      {/* Background with healthcare professional */}
      <View style={styles.background}>
        <View style={styles.orangeBackground} />
        <View style={styles.whiteCurve} />
        
        {/* Healthcare professional image placeholder */}
        <View style={styles.professionalContainer}>
          <View style={styles.professionalImage}>
            {/* This would be replaced with actual image */}
            <View style={styles.professionalPlaceholder}>
              <Ionicons name="medical" size={60} color="#4A5568" />
            </View>
          </View>
        </View>
      </View>

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <View style={styles.logoIcon}>
            <Ionicons name="medical-outline" size={40} color="#FF6B35" />
          </View>
          <Text style={styles.logoText}>MEDIFLOW</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.getStartedButton}
          onPress={() => router.push('/signup')}
        >
          <Text style={styles.getStartedText}>GET START</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.loginButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.loginText}>LOGIN</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B35',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  orangeBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FF6B35',
  },
  whiteCurve: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 200,
    height: 200,
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 100,
  },
  professionalContainer: {
    position: 'absolute',
    top: 100,
    right: 20,
    width: 200,
    height: 300,
  },
  professionalImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  professionalPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    padding: 30,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  logoIcon: {
    marginBottom: 15,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    letterSpacing: 2,
  },
  buttonContainer: {
    paddingHorizontal: 40,
    paddingBottom: 40,
    gap: 20,
  },
  getStartedButton: {
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#FFF',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  getStartedText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  loginButton: {
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#FFF',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  loginText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
}); 