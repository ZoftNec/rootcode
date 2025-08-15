import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RoleSelectionScreen() {
  const roles = [
    {
      id: 'patient',
      title: 'Patient',
      description: 'Access your medical records, book appointments, and manage your health',
      icon: 'person',
      color: '#FF6B35',
      route: '/login'
    },
    {
      id: 'doctor',
      title: 'Doctor',
      description: 'Manage patients, appointments, and medical records',
      icon: 'medical',
      color: '#2D3748',
      route: '/doctor-dash'
    },
    {
      id: 'nurse',
      title: 'Nurse',
      description: 'Patient care, medication management, and vital monitoring',
      icon: 'fitness',
      color: '#38A169',
      route: '/nurse-dash'
    },
    {
      id: 'admin',
      title: 'Administrator',
      description: 'Hospital management, staff coordination, and system administration',
      icon: 'settings',
      color: '#805AD5',
      route: '/admin-dash'
    }
  ];

  const handleRoleSelection = (role: any) => {
    if (role.id === 'patient') {
      router.push(role.route);
    } else {
      // For staff roles, go directly to their dashboard
      router.push(role.route);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D3748" />
      
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="medical" size={48} color="#FF6B35" />
          <Text style={styles.headerTitle}>Healthcare App</Text>
          <Text style={styles.headerSubtitle}>Choose your role to continue</Text>
        </View>
      </View>

      <View style={styles.rolesContainer}>
        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[styles.roleCard, { borderColor: role.color }]}
            onPress={() => handleRoleSelection(role)}
          >
            <View style={[styles.roleIcon, { backgroundColor: role.color }]}>
              <Ionicons name={role.icon as any} size={32} color="#FFF" />
            </View>
            
            <View style={styles.roleContent}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleDescription}>{role.description}</Text>
            </View>
            
            <Ionicons name="chevron-forward" size={24} color={role.color} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Select your role to access the appropriate features and dashboard
        </Text>
        <TouchableOpacity style={styles.helpButton}>
          <Ionicons name="help-circle" size={20} color="#718096" />
          <Text style={styles.helpText}>Need Help?</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    backgroundColor: '#2D3748',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
  },
  headerSubtitle: {
    color: '#A0AEC0',
    fontSize: 16,
    marginTop: 5,
  },
  rolesContainer: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    gap: 15,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  roleIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 5,
  },
  roleDescription: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 15,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  helpText: {
    fontSize: 14,
    color: '#718096',
    textDecorationLine: 'underline',
  },
});
