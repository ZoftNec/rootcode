import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRequireAuth } from '../hooks/useRequireAuth';

export default function NurseDashboardScreen() {
  useRequireAuth(['nurse']);
  const [activeTab, setActiveTab] = useState('patients');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D3748" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => router.push('/settings')}
        >
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={styles.welcomeText}>Nurse Maria Garcia</Text>
          <Text style={styles.subtitleText}>Emergency Department</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.notificationButton}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons name="notifications" size={24} color="#FFF" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="bed" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Patients Under Care</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="medical" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Medications Due</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="alert-circle" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Critical Alerts</Text>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'patients' && styles.activeTab]}
          onPress={() => setActiveTab('patients')}
        >
          <Text style={[styles.tabText, activeTab === 'patients' && styles.activeTabText]}>
            Patients
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'medications' && styles.activeTab]}
          onPress={() => setActiveTab('medications')}
        >
          <Text style={[styles.tabText, activeTab === 'medications' && styles.activeTabText]}>
            Medications
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'vitals' && styles.activeTab]}
          onPress={() => setActiveTab('vitals')}
        >
          <Text style={[styles.tabText, activeTab === 'vitals' && styles.activeTabText]}>
            Vitals
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'patients' && (
          <View style={styles.patientsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Patient Care List</Text>
              <TouchableOpacity style={styles.addButton}>
                <Ionicons name="add" size={20} color="#FFF" />
                <Text style={styles.addButtonText}>Add Patient</Text>
              </TouchableOpacity>
            </View>
            
            {/* Patient Cards */}
            <View style={styles.patientCard}>
              <View style={styles.patientHeader}>
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={20} color="#FFF" />
                </View>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>John Smith</Text>
                  <Text style={styles.patientDetails}>Room 201 | Bed A</Text>
                  <Text style={styles.patientCondition}>Post-op Recovery</Text>
                </View>
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityText}>High</Text>
                </View>
              </View>
              
              <View style={styles.vitalSigns}>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>BP</Text>
                  <Text style={styles.vitalValue}>120/80</Text>
                </View>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>HR</Text>
                  <Text style={styles.vitalValue}>72</Text>
                </View>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>Temp</Text>
                  <Text style={styles.vitalValue}>98.6°F</Text>
                </View>
              </View>
              
              <View style={styles.patientActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="medical" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Give Medication</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="pulse" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Check Vitals</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="chatbubble" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Message Doctor</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.patientCard}>
              <View style={styles.patientHeader}>
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={20} color="#FFF" />
                </View>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>Sarah Johnson</Text>
                  <Text style={styles.patientDetails}>Room 203 | Bed B</Text>
                  <Text style={styles.patientCondition}>Fever Monitoring</Text>
                </View>
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityText}>Medium</Text>
                </View>
              </View>
              
              <View style={styles.vitalSigns}>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>BP</Text>
                  <Text style={styles.vitalValue}>118/75</Text>
                </View>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>HR</Text>
                  <Text style={styles.vitalValue}>85</Text>
                </View>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>Temp</Text>
                  <Text style={styles.vitalValue}>101.2°F</Text>
                </View>
              </View>
              
              <View style={styles.patientActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="medical" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Give Medication</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="pulse" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Check Vitals</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="chatbubble" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Message Doctor</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'medications' && (
          <View style={styles.medicationsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Medication Schedule</Text>
              <TouchableOpacity style={styles.viewAllButton}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {/* Medication Cards */}
            <View style={styles.medicationCard}>
              <View style={styles.medicationHeader}>
                <View style={styles.medicationInfo}>
                  <Text style={styles.medicationName}>Acetaminophen 500mg</Text>
                  <Text style={styles.patientName}>John Smith - Room 201</Text>
                  <Text style={styles.medicationTime}>Due: 2:00 PM</Text>
                </View>
                <View style={styles.medicationStatus}>
                  <Text style={styles.statusText}>Pending</Text>
                </View>
              </View>
              
              <View style={styles.medicationDetails}>
                <Text style={styles.detailText}>Dosage: 1 tablet</Text>
                <Text style={styles.detailText}>Route: Oral</Text>
                <Text style={styles.detailText}>Frequency: Every 6 hours</Text>
              </View>
              
              <View style={styles.medicationActions}>
                <TouchableOpacity style={styles.medicationActionButton}>
                  <Ionicons name="checkmark-circle" size={16} color="#FFF" />
                  <Text style={styles.medicationActionText}>Administer</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.medicationActionButton}>
                  <Ionicons name="time" size={16} color="#FFF" />
                  <Text style={styles.medicationActionText}>Reschedule</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.medicationCard}>
              <View style={styles.medicationHeader}>
                <View style={styles.medicationInfo}>
                  <Text style={styles.medicationName}>Ibuprofen 400mg</Text>
                  <Text style={styles.patientName}>Sarah Johnson - Room 203</Text>
                  <Text style={styles.medicationTime}>Due: 1:30 PM</Text>
                </View>
                <View style={styles.medicationStatus}>
                  <Text style={styles.statusText}>Overdue</Text>
                </View>
              </View>
              
              <View style={styles.medicationDetails}>
                <Text style={styles.detailText}>Dosage: 1 tablet</Text>
                <Text style={styles.detailText}>Route: Oral</Text>
                <Text style={styles.detailText}>Frequency: Every 8 hours</Text>
              </View>
              
              <View style={styles.medicationActions}>
                <TouchableOpacity style={styles.medicationActionButton}>
                  <Ionicons name="checkmark-circle" size={16} color="#FFF" />
                  <Text style={styles.medicationActionText}>Administer</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.medicationActionButton}>
                  <Ionicons name="time" size={16} color="#FFF" />
                  <Text style={styles.medicationActionText}>Reschedule</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'vitals' && (
          <View style={styles.vitalsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Vital Signs Monitoring</Text>
              <TouchableOpacity style={styles.addVitalButton}>
                <Ionicons name="add" size={20} color="#FFF" />
                <Text style={styles.addVitalButtonText}>Add Reading</Text>
              </TouchableOpacity>
            </View>
            
            {/* Vital Signs Cards */}
            <View style={styles.vitalCard}>
              <View style={styles.vitalHeader}>
                <Text style={styles.vitalTitle}>Room 201 - John Smith</Text>
                <Text style={styles.vitalTime}>Last Updated: 1:45 PM</Text>
              </View>
              
              <View style={styles.vitalReadings}>
                <View style={styles.vitalReading}>
                  <Ionicons name="heart" size={20} color="#FF6B35" />
                  <Text style={styles.vitalLabel}>Blood Pressure</Text>
                  <Text style={styles.vitalValue}>120/80 mmHg</Text>
                  <Text style={styles.vitalStatus}>Normal</Text>
                </View>
                
                <View style={styles.vitalReading}>
                  <Ionicons name="pulse" size={20} color="#FF6B35" />
                  <Text style={styles.vitalLabel}>Heart Rate</Text>
                  <Text style={styles.vitalValue}>72 bpm</Text>
                  <Text style={styles.vitalStatus}>Normal</Text>
                </View>
                
                <View style={styles.vitalReading}>
                  <Ionicons name="thermometer" size={20} color="#FF6B35" />
                  <Text style={styles.vitalLabel}>Temperature</Text>
                  <Text style={styles.vitalValue}>98.6°F</Text>
                  <Text style={styles.vitalStatus}>Normal</Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.updateVitalButton}>
                <Ionicons name="refresh" size={16} color="#FFF" />
                <Text style={styles.updateVitalText}>Update Vitals</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.vitalCard}>
              <View style={styles.vitalHeader}>
                <Text style={styles.vitalTitle}>Room 203 - Sarah Johnson</Text>
                <Text style={styles.vitalTime}>Last Updated: 1:30 PM</Text>
              </View>
              
              <View style={styles.vitalReadings}>
                <View style={styles.vitalReading}>
                  <Ionicons name="heart" size={20} color="#FF6B35" />
                  <Text style={styles.vitalLabel}>Blood Pressure</Text>
                  <Text style={styles.vitalValue}>118/75 mmHg</Text>
                  <Text style={styles.vitalStatus}>Normal</Text>
                </View>
                
                <View style={styles.vitalReading}>
                  <Ionicons name="pulse" size={20} color="#FF6B35" />
                  <Text style={styles.vitalLabel}>Heart Rate</Text>
                  <Text style={styles.vitalValue}>85 bpm</Text>
                  <Text style={styles.vitalStatus}>Elevated</Text>
                </View>
                
                <View style={styles.vitalReading}>
                  <Ionicons name="thermometer" size={20} color="#FF6B35" />
                  <Text style={styles.vitalLabel}>Temperature</Text>
                  <Text style={styles.vitalValue}>101.2°F</Text>
                  <Text style={styles.vitalStatus}>Fever</Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.updateVitalButton}>
                <Ionicons name="refresh" size={16} color="#FFF" />
                <Text style={styles.updateVitalText}>Update Vitals</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="add-circle" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>New Patient</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="medical" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Medications</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="alert" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Alerts</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2D3748',
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    alignItems: 'center',
  },
  welcomeText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitleText: {
    color: '#A0AEC0',
    fontSize: 14,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B35',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
    marginTop: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginHorizontal: 3,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  tabText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#718096',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  patientsSection: {
    paddingHorizontal: 20,
  },
  medicationsSection: {
    paddingHorizontal: 20,
  },
  vitalsSection: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    gap: 5,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  viewAllButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  viewAllText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  addVitalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    gap: 5,
  },
  addVitalButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  patientCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  patientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  patientDetails: {
    fontSize: 14,
    color: '#718096',
  },
  patientCondition: {
    fontSize: 12,
    color: '#FF6B35',
    fontWeight: '600',
  },
  priorityBadge: {
    backgroundColor: '#FED7D7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  priorityText: {
    fontSize: 12,
    color: '#C53030',
    fontWeight: '600',
  },
  vitalSigns: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
    paddingVertical: 10,
    backgroundColor: '#F7FAFC',
    borderRadius: 8,
  },
  vitalItem: {
    alignItems: 'center',
  },
  vitalLabel: {
    fontSize: 12,
    color: '#718096',
    fontWeight: '500',
  },
  vitalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  patientActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 5,
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  medicationCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  medicationInfo: {
    flex: 1,
  },
  medicationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  medicationTime: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  medicationStatus: {
    backgroundColor: '#FED7D7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 12,
    color: '#C53030',
    fontWeight: '600',
  },
  medicationDetails: {
    marginBottom: 15,
  },
  detailText: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 2,
  },
  medicationActions: {
    flexDirection: 'row',
    gap: 10,
  },
  medicationActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 5,
  },
  medicationActionText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  vitalCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  vitalHeader: {
    marginBottom: 15,
  },
  vitalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  vitalTime: {
    fontSize: 12,
    color: '#718096',
  },
  vitalReadings: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  vitalReading: {
    alignItems: 'center',
  },
  vitalStatus: {
    fontSize: 12,
    color: '#38A169',
    fontWeight: '600',
  },
  updateVitalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 5,
  },
  updateVitalText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    backgroundColor: '#2D3748',
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  quickActionButton: {
    alignItems: 'center',
    padding: 10,
  },
  quickActionText: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 5,
    fontWeight: '500',
  },
});
