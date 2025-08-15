import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRequireAuth } from '../hooks/useRequireAuth';

export default function DoctorDashboardScreen() {
  useRequireAuth(['doctor']);
  const [activeTab, setActiveTab] = useState('appointments');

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
          <Text style={styles.welcomeText}>Dr. Sarah Johnson</Text>
          <Text style={styles.specialtyText}>Cardiologist</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.notificationButton}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons name="notifications" size={24} color="#FFF" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="calendar" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Today's Appointments</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="people" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Patients Waiting</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="chatbubbles" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>New Messages</Text>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'appointments' && styles.activeTab]}
          onPress={() => setActiveTab('appointments')}
        >
          <Text style={[styles.tabText, activeTab === 'appointments' && styles.activeTabText]}>
            Appointments
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'patients' && styles.activeTab]}
          onPress={() => setActiveTab('patients')}
        >
          <Text style={[styles.tabText, activeTab === 'patients' && styles.activeTabText]}>
            Patients
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'messages' && styles.activeTab]}
          onPress={() => setActiveTab('messages')}
        >
          <Text style={[styles.tabText, activeTab === 'messages' && styles.activeTabText]}>
            Messages
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'appointments' && (
          <View style={styles.appointmentsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's Appointments</Text>
              <TouchableOpacity style={styles.viewAllButton}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {/* Appointment Cards */}
            <View style={styles.appointmentCard}>
              <View style={styles.appointmentHeader}>
                <View style={styles.patientInfo}>
                  <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={20} color="#FFF" />
                  </View>
                  <View>
                    <Text style={styles.patientName}>John Smith</Text>
                    <Text style={styles.appointmentTime}>09:00 AM</Text>
                  </View>
                </View>
                <View style={styles.appointmentStatus}>
                  <Text style={styles.statusText}>Waiting</Text>
                </View>
              </View>
              
              <View style={styles.appointmentDetails}>
                <Text style={styles.detailText}>Age: 45 | Blood Pressure Check</Text>
                <Text style={styles.detailText}>Room: 201</Text>
              </View>
              
              <View style={styles.appointmentActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="medical" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Add Diagnosis</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="chatbubble" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Message</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.appointmentCard}>
              <View style={styles.appointmentHeader}>
                <View style={styles.patientInfo}>
                  <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={20} color="#FFF" />
                  </View>
                  <View>
                    <Text style={styles.patientName}>Mary Johnson</Text>
                    <Text style={styles.appointmentTime}>10:30 AM</Text>
                  </View>
                </View>
                <View style={styles.appointmentStatus}>
                  <Text style={styles.statusText}>In Progress</Text>
                </View>
              </View>
              
              <View style={styles.appointmentDetails}>
                <Text style={styles.detailText}>Age: 62 | ECG Review</Text>
                <Text style={styles.detailText}>Room: 203</Text>
              </View>
              
              <View style={styles.appointmentActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="medical" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Add Diagnosis</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="chatbubble" size={16} color="#FFF" />
                  <Text style={styles.actionButtonText}>Message</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'patients' && (
          <View style={styles.patientsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Patients</Text>
              <TouchableOpacity style={styles.viewAllButton}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {/* Patient Cards */}
            <View style={styles.patientCard}>
              <View style={styles.patientHeader}>
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={20} color="#FFF" />
                </View>
                <View style={styles.patientDetails}>
                  <Text style={styles.patientName}>Robert Wilson</Text>
                  <Text style={styles.patientInfo}>Age: 58 | Last Visit: 2 days ago</Text>
                </View>
              </View>
              
              <View style={styles.patientActions}>
                <TouchableOpacity style={styles.patientActionButton}>
                  <Ionicons name="document-text" size={16} color="#FF6B35" />
                  <Text style={styles.patientActionText}>View Records</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.patientActionButton}>
                  <Ionicons name="chatbubble" size={16} color="#FF6B35" />
                  <Text style={styles.patientActionText}>Message</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'messages' && (
          <View style={styles.messagesSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Messages</Text>
              <TouchableOpacity style={styles.viewAllButton}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {/* Message Cards */}
            <View style={styles.messageCard}>
              <View style={styles.messageHeader}>
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={20} color="#FFF" />
                </View>
                <View style={styles.messageInfo}>
                  <Text style={styles.messageSender}>Dr. Michael Brown</Text>
                  <Text style={styles.messagePreview}>Patient consultation needed...</Text>
                </View>
                <Text style={styles.messageTime}>2m ago</Text>
              </View>
            </View>

            <View style={styles.messageCard}>
              <View style={styles.messageHeader}>
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={20} color="#FFF" />
                </View>
                <View style={styles.messageInfo}>
                  <Text style={styles.messageSender}>Nurse Sarah</Text>
                  <Text style={styles.messagePreview}>Room 201 is ready for next patient</Text>
                </View>
                <Text style={styles.messageTime}>15m ago</Text>
              </View>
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
          <Ionicons name="calendar" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Schedule</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="medical" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Prescribe</Text>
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
  specialtyText: {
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
  appointmentsSection: {
    paddingHorizontal: 20,
  },
  patientsSection: {
    paddingHorizontal: 20,
  },
  messagesSection: {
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
  appointmentCard: {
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
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  patientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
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
  patientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  appointmentTime: {
    fontSize: 14,
    color: '#718096',
  },
  appointmentStatus: {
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
  appointmentDetails: {
    marginBottom: 15,
  },
  detailText: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 2,
  },
  appointmentActions: {
    flexDirection: 'row',
    gap: 10,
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
    fontSize: 14,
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
  patientDetails: {
    flex: 1,
    marginLeft: 10,
  },
  patientInfo: {
    fontSize: 14,
    color: '#718096',
  },
  patientActions: {
    flexDirection: 'row',
    gap: 10,
  },
  patientActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 5,
  },
  patientActionText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  messageCard: {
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
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageInfo: {
    flex: 1,
    marginLeft: 10,
  },
  messageSender: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  messagePreview: {
    fontSize: 14,
    color: '#718096',
  },
  messageTime: {
    fontSize: 12,
    color: '#A0AEC0',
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
