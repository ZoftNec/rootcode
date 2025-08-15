import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSupabaseAuth } from '../contexts/SupabaseAuthContext';
import { SupabaseDatabaseService } from '../lib/supabaseDatabase';
import { Emergency, Ambulance } from '../lib/data';

export default function EmergencyScreen() {
  const { userProfile } = useSupabaseAuth();
  const [emergencyType, setEmergencyType] = useState<string>('');
  const [severity, setSeverity] = useState<string>('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeEmergency, setActiveEmergency] = useState<Emergency | null>(null);
  const [ambulance, setAmbulance] = useState<Ambulance | null>(null);

  const emergencyTypes = [
    { id: 'medical', title: 'Medical Emergency', icon: 'medical', color: '#E53E3E' },
    { id: 'trauma', title: 'Trauma/Accident', icon: 'car-crash', color: '#DD6B20' },
    { id: 'cardiac', title: 'Cardiac Emergency', icon: 'heart', color: '#C53030' },
    { id: 'respiratory', title: 'Respiratory Emergency', icon: 'lungs', color: '#2B6CB0' },
    { id: 'other', title: 'Other Emergency', icon: 'warning', color: '#805AD5' },
  ];

  const severityLevels = [
    { id: 'low', title: 'Low Priority', color: '#38A169' },
    { id: 'medium', title: 'Medium Priority', color: '#D69E2E' },
    { id: 'high', title: 'High Priority', color: '#DD6B20' },
    { id: 'critical', title: 'Critical', color: '#C53030' },
  ];

  const handleEmergencyCall = async () => {
    if (!emergencyType || !severity || !description || !location) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const emergencyData = {
        patient_id: userProfile?.id,
        caller_name: userProfile?.full_name || 'Unknown',
        caller_phone: userProfile?.phone || '',
        location,
        emergency_type: emergencyType as any,
        severity: severity as any,
        description,
        status: 'pending' as const,
      };

             const emergencyId = await SupabaseDatabaseService.createEmergency(emergencyData);
       const newEmergency = await SupabaseDatabaseService.getEmergencyById(emergencyId);
      
      if (newEmergency) {
        setActiveEmergency(newEmergency);
        await dispatchAmbulance(newEmergency);
      }

      Alert.alert(
        'Emergency Reported',
        'Your emergency has been reported. Help is on the way.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to report emergency. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const dispatchAmbulance = async (emergency: Emergency) => {
    try {
             const availableAmbulances = await SupabaseDatabaseService.getAvailableAmbulances();
      
      if (availableAmbulances.length > 0) {
        const selectedAmbulance = availableAmbulances[0];
        
        // Update ambulance status
                 await SupabaseDatabaseService.updateAmbulance(selectedAmbulance.id, {
           status: 'busy',
           current_emergency_id: emergency.id,
         });

        // Update emergency status
                 await SupabaseDatabaseService.updateEmergency(emergency.id, {
           status: 'dispatched',
           ambulance_id: selectedAmbulance.id,
         });

        setAmbulance(selectedAmbulance);
        
        // Simulate ambulance arrival
        setTimeout(async () => {
                     await SupabaseDatabaseService.updateEmergency(emergency.id, {
             status: 'in_transit',
           });
        }, 5000);
      }
    } catch (error) {
      console.error('Error dispatching ambulance:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#E53E3E';
      case 'dispatched': return '#DD6B20';
      case 'in_transit': return '#3182CE';
      case 'arrived': return '#38A169';
      case 'completed': return '#805AD5';
      default: return '#718096';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Processing...';
      case 'dispatched': return 'Ambulance Dispatched';
      case 'in_transit': return 'Ambulance En Route';
      case 'arrived': return 'Ambulance Arrived';
      case 'completed': return 'Emergency Resolved';
      default: return 'Unknown';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#C53030" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Emergency Services</Text>
        
        <TouchableOpacity 
          style={styles.phoneButton}
          onPress={() => Alert.alert('Emergency Call', 'Calling emergency services...')}
        >
          <Ionicons name="call" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeEmergency ? (
          <View style={styles.activeEmergencyContainer}>
            <View style={styles.emergencyStatus}>
              <Ionicons name="warning" size={48} color="#C53030" />
              <Text style={styles.emergencyTitle}>Active Emergency</Text>
              <Text style={styles.emergencyDescription}>{activeEmergency.description}</Text>
              
              <View style={styles.statusContainer}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(activeEmergency.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(activeEmergency.status)}</Text>
                </View>
              </View>
            </View>

            {ambulance && (
              <View style={styles.ambulanceInfo}>
                <Text style={styles.ambulanceTitle}>Ambulance Information</Text>
                <View style={styles.ambulanceDetails}>
                  <Text style={styles.ambulanceText}>Vehicle: {ambulance.vehicle_number}</Text>
                  <Text style={styles.ambulanceText}>Driver: {ambulance.driver_name}</Text>
                  <Text style={styles.ambulanceText}>Phone: {ambulance.driver_phone}</Text>
                </View>
              </View>
            )}

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setActiveEmergency(null)}
            >
              <Text style={styles.cancelButtonText}>Cancel Emergency</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            {/* Emergency Type Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Emergency Type</Text>
              <View style={styles.emergencyTypeGrid}>
                {emergencyTypes.map((type) => (
                  <TouchableOpacity
                    key={type.id}
                    style={[
                      styles.emergencyTypeCard,
                      emergencyType === type.id && { borderColor: type.color, backgroundColor: `${type.color}10` }
                    ]}
                    onPress={() => setEmergencyType(type.id)}
                  >
                    <Ionicons name={type.icon as any} size={32} color={type.color} />
                    <Text style={styles.emergencyTypeText}>{type.title}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Severity Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Severity Level</Text>
              <View style={styles.severityContainer}>
                {severityLevels.map((level) => (
                  <TouchableOpacity
                    key={level.id}
                    style={[
                      styles.severityChip,
                      severity === level.id && { backgroundColor: level.color }
                    ]}
                    onPress={() => setSeverity(level.id)}
                  >
                    <Text style={[
                      styles.severityText,
                      severity === level.id && styles.selectedSeverityText
                    ]}>
                      {level.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Location Input */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Location</Text>
              <TouchableOpacity style={styles.locationInput}>
                <Ionicons name="location" size={20} color="#718096" />
                <Text style={styles.locationText}>Current Location</Text>
                <Ionicons name="chevron-forward" size={20} color="#718096" />
              </TouchableOpacity>
            </View>

            {/* Description Input */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionText}>
                  Please describe the emergency situation in detail...
                </Text>
              </View>
            </View>

            {/* Emergency Call Button */}
            <TouchableOpacity
              style={[styles.emergencyButton, loading && styles.disabledButton]}
              onPress={handleEmergencyCall}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <>
                  <Ionicons name="call" size={24} color="#FFF" />
                  <Text style={styles.emergencyButtonText}>Report Emergency</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Quick Actions */}
            <View style={styles.quickActions}>
              <Text style={styles.quickActionsTitle}>Quick Actions</Text>
              <View style={styles.quickActionsGrid}>
                <TouchableOpacity style={styles.quickActionButton}>
                  <Ionicons name="call" size={24} color="#C53030" />
                  <Text style={styles.quickActionText}>Call 911</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.quickActionButton}>
                  <Ionicons name="medical" size={24} color="#C53030" />
                  <Text style={styles.quickActionText}>First Aid</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.quickActionButton}>
                  <Ionicons name="location" size={24} color="#C53030" />
                  <Text style={styles.quickActionText}>Share Location</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.quickActionButton}>
                  <Ionicons name="people" size={24} color="#C53030" />
                  <Text style={styles.quickActionText}>Emergency Contacts</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#C53030',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  phoneButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  activeEmergencyContainer: {
    paddingTop: 20,
  },
  emergencyStatus: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emergencyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C53030',
    marginTop: 10,
  },
  emergencyDescription: {
    fontSize: 16,
    color: '#4A5568',
    textAlign: 'center',
    marginTop: 5,
  },
  statusContainer: {
    marginTop: 15,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  ambulanceInfo: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ambulanceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 15,
  },
  ambulanceDetails: {
    gap: 8,
  },
  ambulanceText: {
    fontSize: 16,
    color: '#4A5568',
  },
  cancelButton: {
    backgroundColor: '#E53E3E',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 15,
  },
  emergencyTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  emergencyTypeCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emergencyTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 8,
    textAlign: 'center',
  },
  severityContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  severityChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F7FAFC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  severityText: {
    fontSize: 14,
    color: '#4A5568',
  },
  selectedSeverityText: {
    color: '#FFF',
  },
  locationInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  locationText: {
    flex: 1,
    fontSize: 16,
    color: '#4A5568',
    marginLeft: 10,
  },
  descriptionContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 100,
  },
  descriptionText: {
    fontSize: 16,
    color: '#A0AEC0',
  },
  emergencyButton: {
    backgroundColor: '#C53030',
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    gap: 10,
  },
  disabledButton: {
    backgroundColor: '#A0AEC0',
  },
  emergencyButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quickActions: {
    marginTop: 30,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickActionButton: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 8,
  },
});
