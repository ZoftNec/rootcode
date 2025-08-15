import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { testSupabaseConnection } from '../lib/supabase';

export default function SupabaseConnectionTest() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const testConnection = async () => {
    setIsLoading(true);
    try {
      const connected = await testSupabaseConnection();
      setIsConnected(connected);
      if (connected) {
        Alert.alert('✅ Success', 'Supabase connection is working!');
      } else {
        Alert.alert('❌ Error', 'Failed to connect to Supabase. Check your configuration.');
      }
    } catch (error) {
      setIsConnected(false);
      Alert.alert('❌ Error', 'Connection test failed. Check your configuration.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Supabase Connection Test</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusLabel}>Connection Status:</Text>
        <View style={[styles.statusIndicator, { backgroundColor: isConnected === null ? '#F59E0B' : isConnected ? '#10B981' : '#EF4444' }]}>
          <Text style={styles.statusText}>
            {isConnected === null ? 'Testing...' : isConnected ? 'Connected' : 'Failed'}
          </Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.testButton, isLoading && styles.disabledButton]} 
        onPress={testConnection}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Testing...' : 'Test Connection'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.instructions}>
        Make sure you have:
        {'\n'}1. Created a Supabase project
        {'\n'}2. Updated your credentials in lib/supabase.ts
        {'\n'}3. Created the database tables
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    margin: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 20,
    textAlign: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusLabel: {
    fontSize: 16,
    color: '#4A5568',
    marginRight: 10,
  },
  statusIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  testButton: {
    backgroundColor: '#3182CE',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#A0AEC0',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  instructions: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
  },
});
