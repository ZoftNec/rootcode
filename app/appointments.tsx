import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSupabaseAuth } from '../contexts/SupabaseAuthContext';
import { Appointment, Department, Doctor } from '../lib/data';
import { SupabaseDatabaseService } from '../lib/supabaseDatabase';

interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

interface DaySchedule {
  date: string;
  timeSlots: TimeSlot[];
}

export default function AppointmentsScreen() {
  const { userProfile } = useSupabaseAuth();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'book'>('upcoming');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingNotes, setBookingNotes] = useState('');
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);

  useEffect(() => {
    if (userProfile) {
      loadAppointments();
      loadDoctors();
      loadDepartments();
    }
  }, [userProfile]);

  const loadAppointments = async () => {
    if (!userProfile) return;

    try {
              const userAppointments = await SupabaseDatabaseService.getAppointmentsByPatient(userProfile.id);
    setAppointments(userAppointments);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const loadDoctors = async () => {
    try {
              const allDoctors = await SupabaseDatabaseService.getUsersByRole('doctor') as Doctor[];
      setDoctors(allDoctors);
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const loadDepartments = async () => {
    try {
              const allDepartments = await SupabaseDatabaseService.getAllDepartments();
      setDepartments(allDepartments);
    } catch (error) {
      console.error('Error loading departments:', error);
    }
  };

  const getUpcomingAppointments = () => {
    const today = new Date();
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate >= today && apt.status !== 'cancelled' && apt.status !== 'completed';
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  const getPastAppointments = () => {
    const today = new Date();
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate < today || apt.status === 'completed';
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const checkAvailability = async () => {
    if (!selectedDoctor || !selectedDate) return;

    setLoading(true);
    try {
              const existingAppointments = await SupabaseDatabaseService.getAppointmentsByDate(selectedDate);
      const doctorAppointments = existingAppointments.filter(apt => apt.doctor_id === selectedDoctor);

      // Generate time slots (9 AM to 5 PM, 30-minute intervals)
      const timeSlots: TimeSlot[] = [];
      for (let hour = 9; hour < 17; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
          const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
          const isBooked = doctorAppointments.some(apt => apt.time === time);
          timeSlots.push({
            time,
            available: !isBooked,
            appointmentId: doctorAppointments.find(apt => apt.time === time)?.id
          });
        }
      }

      setAvailableSlots(timeSlots);
    } catch (error) {
      console.error('Error checking availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !selectedDate || !selectedTime || !userProfile) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const selectedDoctorData = doctors.find(d => d.id === selectedDoctor);
      
      const appointmentData = {
        patient_id: userProfile.id,
        doctor_id: selectedDoctor,
        department: selectedDoctorData?.department || '',
      date: selectedDate,
      time: selectedTime,
        status: 'scheduled' as const,
        type: 'consultation' as const,
        notes: bookingNotes,
      };

              await SupabaseDatabaseService.createAppointment(appointmentData);
      
      // Create notification for doctor
              await SupabaseDatabaseService.createNotification({
        user_id: selectedDoctor,
        title: 'New Appointment',
        message: `New appointment scheduled with ${userProfile.full_name} on ${selectedDate} at ${selectedTime}`,
        type: 'appointment',
        is_read: false,
      });

      Alert.alert('Success', 'Appointment booked successfully!', [
        { text: 'OK', onPress: () => {
          setShowBookingModal(false);
          loadAppointments();
          resetBookingForm();
        }}
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId: string) => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          onPress: async () => {
            try {
              await SupabaseDatabaseService.updateAppointment(appointmentId, { status: 'cancelled' });
              loadAppointments();
              Alert.alert('Success', 'Appointment cancelled successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to cancel appointment');
            }
          }
        }
      ]
    );
  };

  const resetBookingForm = () => {
    setSelectedDepartment('');
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
    setBookingNotes('');
    setAvailableSlots([]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return '#38A169';
      case 'scheduled': return '#3182CE';
      case 'completed': return '#805AD5';
      case 'cancelled': return '#E53E3E';
      default: return '#718096';
    }
  };

  const getDoctorName = (doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor?.full_name || 'Unknown Doctor';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D3748" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Appointments</Text>
        
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowBookingModal(true)}
        >
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'book' && styles.activeTab]}
          onPress={() => setActiveTab('book')}
        >
          <Text style={[styles.tabText, activeTab === 'book' && styles.activeTabText]}>
            Book New
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'upcoming' ? (
          <View>
            {/* Upcoming Appointments */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
              {getUpcomingAppointments().length === 0 ? (
              <View style={styles.emptyState}>
                  <Ionicons name="calendar-outline" size={48} color="#A0AEC0" />
                  <Text style={styles.emptyText}>No upcoming appointments</Text>
              </View>
            ) : (
                getUpcomingAppointments().map((appointment) => (
                  <View key={appointment.id} style={styles.appointmentCard}>
                    <View style={styles.appointmentHeader}>
                      <View style={styles.appointmentInfo}>
                        <Text style={styles.appointmentDate}>
                          {formatDate(appointment.date)} at {appointment.time}
                        </Text>
                        <Text style={styles.doctorName}>
                          Dr. {getDoctorName(appointment.doctor_id)}
                        </Text>
                        <Text style={styles.department}>{appointment.department}</Text>
                      </View>
                      <View style={styles.statusContainer}>
                      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
                          <Text style={styles.statusText}>{appointment.status}</Text>
                        </View>
                      </View>
                    </View>
                    
                    {appointment.notes && (
                      <Text style={styles.appointmentNotes}>{appointment.notes}</Text>
                    )}
                    
                    <View style={styles.appointmentActions}>
                        <TouchableOpacity 
                        style={styles.actionButton}
                          onPress={() => handleCancelAppointment(appointment.id)}
                        >
                        <Ionicons name="close-circle" size={20} color="#E53E3E" />
                        <Text style={styles.actionButtonText}>Cancel</Text>
                        </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/chat-with-doctor')}
                      >
                        <Ionicons name="chatbubble" size={20} color="#3182CE" />
                        <Text style={styles.actionButtonText}>Message</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
            )}
          </View>

            {/* Past Appointments */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Past Appointments</Text>
              {getPastAppointments().slice(0, 3).map((appointment) => (
                <View key={appointment.id} style={styles.appointmentCard}>
                  <View style={styles.appointmentHeader}>
                    <View style={styles.appointmentInfo}>
                      <Text style={styles.appointmentDate}>
                        {formatDate(appointment.date)} at {appointment.time}
                      </Text>
                      <Text style={styles.doctorName}>
                        Dr. {getDoctorName(appointment.doctor_id)}
                      </Text>
                      <Text style={styles.department}>{appointment.department}</Text>
            </View>
                    <View style={styles.statusContainer}>
                      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
                        <Text style={styles.statusText}>{appointment.status}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.bookingSection}>
            <Text style={styles.sectionTitle}>Book New Appointment</Text>
            
            {/* Department Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Department</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.departmentScroll}>
                {departments.map((dept) => (
                <TouchableOpacity
                    key={dept.id}
                    style={[
                      styles.departmentChip,
                      selectedDepartment === dept.name && styles.selectedChip
                    ]}
                    onPress={() => setSelectedDepartment(dept.name)}
                  >
                    <Text style={[
                      styles.chipText,
                      selectedDepartment === dept.name && styles.selectedChipText
                    ]}>
                      {dept.name}
                    </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

            {/* Doctor Selection */}
            {selectedDepartment && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Doctor</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.doctorScroll}>
                  {doctors
                    .filter(doctor => doctor.department === selectedDepartment)
                    .map((doctor) => (
                <TouchableOpacity
                  key={doctor.id}
                        style={[
                          styles.doctorChip,
                          selectedDoctor === doctor.id && styles.selectedChip
                        ]}
                        onPress={() => setSelectedDoctor(doctor.id)}
                      >
                        <Text style={[
                          styles.chipText,
                          selectedDoctor === doctor.id && styles.selectedChipText
                        ]}>
                          Dr. {doctor.full_name}
                        </Text>
                        <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
            )}

            {/* Date Selection */}
            {selectedDoctor && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Date</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
              {Array.from({ length: 14 }, (_, i) => {
                const date = new Date();
                date.setDate(date.getDate() + i);
                const dateString = date.toISOString().split('T')[0];
                return (
                  <TouchableOpacity
                    key={dateString}
                        style={[
                          styles.dateChip,
                          selectedDate === dateString && styles.selectedChip
                        ]}
                        onPress={() => {
                          setSelectedDate(dateString);
                          setSelectedTime('');
                          checkAvailability();
                        }}
                      >
                        <Text style={[
                          styles.chipText,
                          selectedDate === dateString && styles.selectedChipText
                        ]}>
                          {date.toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
            )}

            {/* Time Selection */}
            {selectedDate && availableSlots.length > 0 && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Time</Text>
                <View style={styles.timeGrid}>
                  {availableSlots.map((slot) => (
                    <TouchableOpacity
                      key={slot.time}
                      style={[
                        styles.timeSlot,
                        !slot.available && styles.unavailableSlot,
                        selectedTime === slot.time && styles.selectedTimeSlot
                      ]}
                      onPress={() => slot.available && setSelectedTime(slot.time)}
                      disabled={!slot.available}
                    >
                      <Text style={[
                        styles.timeText,
                        !slot.available && styles.unavailableText,
                        selectedTime === slot.time && styles.selectedTimeText
                      ]}>
                        {slot.time}
                      </Text>
                    </TouchableOpacity>
                  ))}
        </View>
              </View>
            )}

            {/* Book Button */}
            {selectedTime && (
              <TouchableOpacity
                style={styles.bookButton}
                onPress={() => setShowBookingModal(true)}
              >
                <Text style={styles.bookButtonText}>Book Appointment</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>

      {/* Booking Modal */}
      <Modal
        visible={showBookingModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Confirm Appointment</Text>
              <TouchableOpacity onPress={() => setShowBookingModal(false)}>
                <Ionicons name="close" size={24} color="#2D3748" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.confirmationDetails}>
              <Text style={styles.confirmationText}>
                <Text style={styles.confirmationLabel}>Doctor:</Text> Dr. {getDoctorName(selectedDoctor)}
              </Text>
              <Text style={styles.confirmationText}>
                <Text style={styles.confirmationLabel}>Date:</Text> {formatDate(selectedDate)}
              </Text>
              <Text style={styles.confirmationText}>
                <Text style={styles.confirmationLabel}>Time:</Text> {selectedTime}
              </Text>
          </View>

            <View style={styles.notesContainer}>
              <Text style={styles.inputLabel}>Notes (Optional)</Text>
              <TextInput
                style={styles.notesInput}
                placeholder="Add any notes for your appointment..."
                value={bookingNotes}
                onChangeText={setBookingNotes}
                multiline
                numberOfLines={3}
              />
        </View>

            <View style={styles.modalActions}>
        <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowBookingModal(false)}
        >
                <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
              
        <TouchableOpacity 
                style={[styles.confirmButton, loading && styles.disabledButton]}
                onPress={handleBookAppointment}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.confirmButtonText}>Confirm Booking</Text>
                )}
        </TouchableOpacity>
      </View>
          </View>
        </View>
      </Modal>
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
    backgroundColor: '#2D3748',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#718096',
  },
  activeTabText: {
    color: '#FFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#A0AEC0',
    marginTop: 10,
  },
  appointmentCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  doctorName: {
    fontSize: 14,
    color: '#4A5568',
    marginTop: 2,
  },
  department: {
    fontSize: 12,
    color: '#718096',
    marginTop: 2,
  },
  statusContainer: {
    marginLeft: 10,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
  },
  appointmentNotes: {
    fontSize: 14,
    color: '#4A5568',
    marginTop: 10,
    fontStyle: 'italic',
  },
  appointmentActions: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 15,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  bookingSection: {
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 10,
  },
  departmentScroll: {
    flexDirection: 'row',
  },
  departmentChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F7FAFC',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedChip: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  chipText: {
    fontSize: 14,
    color: '#4A5568',
  },
  selectedChipText: {
    color: '#FFF',
  },
  doctorScroll: {
    flexDirection: 'row',
  },
  doctorChip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minWidth: 120,
  },
  doctorSpecialty: {
    fontSize: 12,
    color: '#718096',
    marginTop: 2,
  },
  dateScroll: {
    flexDirection: 'row',
  },
  dateChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F7FAFC',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeSlot: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F7FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minWidth: 80,
    alignItems: 'center',
  },
  unavailableSlot: {
    backgroundColor: '#F7FAFC',
    opacity: 0.5,
  },
  selectedTimeSlot: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  timeText: {
    fontSize: 14,
    color: '#4A5568',
  },
  unavailableText: {
    color: '#A0AEC0',
  },
  selectedTimeText: {
    color: '#FFF',
  },
  bookButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  bookButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  confirmationDetails: {
    marginBottom: 20,
  },
  confirmationText: {
    fontSize: 16,
    color: '#4A5568',
    marginBottom: 8,
  },
  confirmationLabel: {
    fontWeight: '600',
    color: '#2D3748',
  },
  notesContainer: {
    marginBottom: 20,
  },
  notesInput: {
    backgroundColor: '#F7FAFC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 80,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#4A5568',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#A0AEC0',
  },
  confirmButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
}); 