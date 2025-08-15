import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppointmentCard from '../components/ui/AppointmentCard';
import MedicalRecordCard from '../components/ui/MedicalRecordCard';
import { useRequireAuth } from '../hooks/useRequireAuth';
import { Appointment, Doctor, HospitalDataManager, MedicalRecord, Notification, Patient } from '../lib/data';

export default function PatientDashboardScreen() {
  const { userProfile } = useRequireAuth(['patient']);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [recentRecords, setRecentRecords] = useState<MedicalRecord[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [doctors, setDoctors] = useState<Record<string, Doctor>>({});

  useEffect(() => {
    if (userProfile) {
      loadDashboardData();
    }
  }, [userProfile]);

  const loadDashboardData = () => {
    if (!userProfile) return;

    // Load patient data
    const patientData = HospitalDataManager.getPatients().find(p => p.id === userProfile.id);
    setPatient(patientData || null);

    // Load appointments
    const patientAppointments = HospitalDataManager.getAppointmentsByPatient(userProfile.id);
    setAppointments(patientAppointments.slice(0, 3)); // Show only 3 recent

    // Load medical records
    const patientRecords = HospitalDataManager.getMedicalRecordsByPatient(userProfile.id);
    setRecentRecords(patientRecords.slice(0, 2)); // Show only 2 recent

    // Load notifications
    const patientNotifications = HospitalDataManager.getNotificationsByUser(userProfile.id);
    setNotifications(patientNotifications.filter(n => !n.is_read));

    // Load doctors data
    const doctorsData = HospitalDataManager.getDoctors();
    const doctorsMap: Record<string, Doctor> = {};
    doctorsData.forEach(doctor => {
      doctorsMap[doctor.id] = doctor;
    });
    setDoctors(doctorsMap);
  };

  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Call',
      'Do you want to call emergency services?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call Emergency', 
          onPress: () => {
            // In a real app, this would initiate a phone call
            Alert.alert('Emergency', 'Calling emergency services...');
          }
        }
      ]
    );
  };

  const getUpcomingAppointments = () => {
    const today = new Date();
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate >= today && apt.status !== 'cancelled' && apt.status !== 'completed';
    });
  };

  const getHealthSummary = () => {
    if (!patient) return null;

    const latestRecord = recentRecords[0];
    if (!latestRecord?.vital_signs) return null;

    return {
      bloodPressure: latestRecord.vital_signs.blood_pressure,
      heartRate: latestRecord.vital_signs.heart_rate,
      temperature: latestRecord.vital_signs.temperature,
      oxygenSaturation: latestRecord.vital_signs.oxygen_saturation,
    };
  };

  const healthSummary = getHealthSummary();
  const upcomingAppointments = getUpcomingAppointments();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.headerIcon}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons name="notifications" size={24} color="#FFF" />
          {notifications.length > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>{notifications.length}</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.patientName}>{patient?.full_name || userProfile?.full_name}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.profileIcon}
          onPress={() => router.push('/settings')}
        >
          <Ionicons name="person" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="calendar" size={24} color="#FF6B35" />
            <Text style={styles.statNumber}>{upcomingAppointments.length}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
          
          <View style={styles.statCard}>
            <Ionicons name="document-text" size={24} color="#FF6B35" />
            <Text style={styles.statNumber}>{recentRecords.length}</Text>
            <Text style={styles.statLabel}>Recent Records</Text>
          </View>
          
          <View style={styles.statCard}>
            <Ionicons name="medical" size={24} color="#FF6B35" />
            <Text style={styles.statNumber}>
              {recentRecords.filter(r => r.medications?.some(m => m.status === 'active')).length}
            </Text>
            <Text style={styles.statLabel}>Active Meds</Text>
          </View>
        </View>

        {/* Main Action Buttons Grid */}
        <View style={styles.actionGrid}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/appointments')}
          >
            <Ionicons name="calendar" size={32} color="#FFF" />
            <Text style={styles.actionButtonText}>Book Appointment</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/medical-records')}
          >
            <Ionicons name="document-text" size={32} color="#FFF" />
            <Text style={styles.actionButtonText}>Medical Records</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/medical-records-rx')}
          >
            <Ionicons name="medical" size={32} color="#FFF" />
            <Text style={styles.actionButtonText}>Prescriptions</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.emergencyButton]}
            onPress={handleEmergencyCall}
          >
            <Ionicons name="warning" size={32} color="#FFF" />
            <Text style={styles.actionButtonText}>Emergency</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Appointments Section */}
        {upcomingAppointments.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
              <TouchableOpacity onPress={() => router.push('/appointments')}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {upcomingAppointments.map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                doctor={doctors[appointment.doctor_id]}
                onPress={() => router.push('/appointments')}
              />
            ))}
          </View>
        )}

        {/* Health Summary Section */}
        {healthSummary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Health Summary</Text>
            <View style={styles.healthSummaryCard}>
              <View style={styles.vitalRow}>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>Blood Pressure</Text>
                  <Text style={styles.vitalValue}>{healthSummary.bloodPressure}</Text>
                </View>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>Heart Rate</Text>
                  <Text style={styles.vitalValue}>{healthSummary.heartRate} bpm</Text>
                </View>
              </View>
              <View style={styles.vitalRow}>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>Temperature</Text>
                  <Text style={styles.vitalValue}>{healthSummary.temperature}°F</Text>
                </View>
                <View style={styles.vitalItem}>
                  <Text style={styles.vitalLabel}>Oxygen</Text>
                  <Text style={styles.vitalValue}>{healthSummary.oxygenSaturation}%</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Recent Medical Records */}
        {recentRecords.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Medical Records</Text>
              <TouchableOpacity onPress={() => router.push('/medical-records')}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {recentRecords.map(record => (
              <MedicalRecordCard
                key={record.id}
                record={record}
                doctor={doctors[record.doctor_id]}
                onPress={() => router.push('/medical-records')}
              />
            ))}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => router.push('/patient-chat-main')}
          >
            <Ionicons name="chatbubble" size={20} color="#FF6B35" />
            <Text style={styles.quickActionText}>Chat with Doctor</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => router.push('/billing')}
          >
            <Ionicons name="card" size={20} color="#FF6B35" />
            <Text style={styles.quickActionText}>Billing & Payments</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Ionicons name="home" size={24} color="#FFF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/appointments')}
        >
          <Ionicons name="calendar" size={24} color="#FFF" />
          <Text style={styles.navText}>Appointments</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/medical-records')}
        >
          <Ionicons name="document-text" size={24} color="#FFF" />
          <Text style={styles.navText}>Records</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/patient-chat-main')}
        >
          <Ionicons name="chatbubble" size={24} color="#FFF" />
          <Text style={styles.navText}>Chat</Text>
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
    backgroundColor: '#FF6B35',
  },
  headerIcon: {
    position: 'relative',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#E53E3E',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  welcomeSection: {
    flex: 1,
    marginLeft: 15,
  },
  welcomeText: {
    color: '#FFF',
    fontSize: 14,
    opacity: 0.9,
  },
  patientName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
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
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    marginTop: 4,
    textAlign: 'center',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 15,
  },
  actionButton: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: '#FF6B35',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emergencyButton: {
    backgroundColor: '#E53E3E',
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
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
  viewAllText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  healthSummaryCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  vitalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  vitalItem: {
    flex: 1,
    alignItems: 'center',
  },
  vitalLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
  },
  vitalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 15,
  },
  quickActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginLeft: 8,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FF6B35',
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
    padding: 8,
  },
  activeNavItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
  },
  navText: {
    fontSize: 10,
    color: '#FFF',
    marginTop: 2,
  },
}); 