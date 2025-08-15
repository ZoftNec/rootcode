import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Appointment, Doctor, Patient } from '../../lib/data';

interface AppointmentCardProps {
  appointment: Appointment;
  doctor?: Doctor;
  patient?: Patient;
  onPress?: () => void;
  showActions?: boolean;
}

export default function AppointmentCard({ 
  appointment, 
  doctor, 
  patient, 
  onPress, 
  showActions = true 
}: AppointmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return '#38A169';
      case 'scheduled': return '#3182CE';
      case 'completed': return '#805AD5';
      case 'cancelled': return '#E53E3E';
      case 'no-show': return '#D69E2E';
      default: return '#718096';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return 'checkmark-circle';
      case 'scheduled': return 'time';
      case 'completed': return 'checkmark-done-circle';
      case 'cancelled': return 'close-circle';
      case 'no-show': return 'alert-circle';
      default: return 'help-circle';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.dateTimeContainer}>
          <Ionicons name="calendar" size={16} color="#718096" />
          <Text style={styles.dateText}>{appointment.date}</Text>
          <Ionicons name="time" size={16} color="#718096" style={styles.timeIcon} />
          <Text style={styles.timeText}>{appointment.time}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
          <Ionicons name={getStatusIcon(appointment.status) as any} size={12} color="#FFF" />
          <Text style={styles.statusText}>{appointment.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.infoRow}>
          <Ionicons name="medical" size={16} color="#718096" />
          <Text style={styles.departmentText}>{appointment.department}</Text>
        </View>

        {doctor && (
          <View style={styles.infoRow}>
            <Ionicons name="person" size={16} color="#718096" />
            <Text style={styles.doctorText}>Dr. {doctor.full_name}</Text>
            <Text style={styles.specialtyText}>({doctor.specialty})</Text>
          </View>
        )}

        {patient && (
          <View style={styles.infoRow}>
            <Ionicons name="person-circle" size={16} color="#718096" />
            <Text style={styles.patientText}>{patient.full_name}</Text>
          </View>
        )}

        {appointment.notes && (
          <View style={styles.notesContainer}>
            <Ionicons name="document-text" size={14} color="#718096" />
            <Text style={styles.notesText}>{appointment.notes}</Text>
          </View>
        )}

        {appointment.symptoms && (
          <View style={styles.symptomsContainer}>
            <Ionicons name="warning" size={14} color="#D69E2E" />
            <Text style={styles.symptomsText}>{appointment.symptoms}</Text>
          </View>
        )}
      </View>

      {showActions && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="call" size={16} color="#3182CE" />
            <Text style={styles.actionText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="chatbubble" size={16} color="#38A169" />
            <Text style={styles.actionText}>Message</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="resize" size={16} color="#805AD5" />
            <Text style={styles.actionText}>Reschedule</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginLeft: 4,
  },
  timeIcon: {
    marginLeft: 12,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginLeft: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFF',
    marginLeft: 4,
  },
  content: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  departmentText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginLeft: 8,
  },
  doctorText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D3748',
    marginLeft: 8,
  },
  specialtyText: {
    fontSize: 12,
    color: '#718096',
    marginLeft: 4,
  },
  patientText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D3748',
    marginLeft: 8,
  },
  notesContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#F7FAFC',
    borderRadius: 6,
  },
  notesText: {
    fontSize: 12,
    color: '#4A5568',
    marginLeft: 6,
    flex: 1,
  },
  symptomsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#FFFBEB',
    borderRadius: 6,
  },
  symptomsText: {
    fontSize: 12,
    color: '#D69E2E',
    marginLeft: 6,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#F7FAFC',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
});
