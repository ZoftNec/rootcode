import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Doctor, MedicalRecord, Patient } from '../../lib/data';

interface MedicalRecordCardProps {
  record: MedicalRecord;
  doctor?: Doctor;
  patient?: Patient;
  onPress?: () => void;
  showActions?: boolean;
}

export default function MedicalRecordCard({ 
  record, 
  doctor, 
  patient, 
  onPress, 
  showActions = true 
}: MedicalRecordCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'consultation': return 'medical';
      case 'lab_result': return 'flask';
      case 'prescription': return 'medical-outline';
      case 'surgery': return 'cut';
      case 'emergency': return 'warning';
      default: return 'document-text';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return '#3182CE';
      case 'lab_result': return '#38A169';
      case 'prescription': return '#805AD5';
      case 'surgery': return '#E53E3E';
      case 'emergency': return '#D69E2E';
      default: return '#718096';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.typeContainer}>
          <View style={[styles.typeIcon, { backgroundColor: getTypeColor(record.type) }]}>
            <Ionicons name={getTypeIcon(record.type) as any} size={16} color="#FFF" />
          </View>
          <View>
            <Text style={styles.typeText}>{record.type.replace('_', ' ').toUpperCase()}</Text>
            <Text style={styles.dateText}>{record.date}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#718096" />
      </View>

      <View style={styles.content}>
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

        {record.diagnosis && (
          <View style={styles.diagnosisContainer}>
            <Ionicons name="alert-circle" size={16} color="#E53E3E" />
            <Text style={styles.diagnosisText}>{record.diagnosis}</Text>
          </View>
        )}

        {record.symptoms && record.symptoms.length > 0 && (
          <View style={styles.symptomsContainer}>
            <Ionicons name="warning" size={14} color="#D69E2E" />
            <Text style={styles.symptomsText}>{record.symptoms.join(', ')}</Text>
          </View>
        )}

        {record.treatment && (
          <View style={styles.treatmentContainer}>
            <Ionicons name="medical" size={14} color="#38A169" />
            <Text style={styles.treatmentText}>{record.treatment}</Text>
          </View>
        )}

        {record.medications && record.medications.length > 0 && (
          <View style={styles.medicationsContainer}>
            <Ionicons name="medical-outline" size={14} color="#805AD5" />
            <Text style={styles.medicationsText}>
              {record.medications.map(med => `${med.name} ${med.dosage}`).join(', ')}
            </Text>
          </View>
        )}

        {record.vital_signs && (
          <View style={styles.vitalsContainer}>
            <Text style={styles.vitalsTitle}>Vital Signs:</Text>
            <View style={styles.vitalsGrid}>
              <View style={styles.vitalItem}>
                <Text style={styles.vitalLabel}>BP</Text>
                <Text style={styles.vitalValue}>{record.vital_signs.blood_pressure}</Text>
              </View>
              <View style={styles.vitalItem}>
                <Text style={styles.vitalLabel}>HR</Text>
                <Text style={styles.vitalValue}>{record.vital_signs.heart_rate}</Text>
              </View>
              <View style={styles.vitalItem}>
                <Text style={styles.vitalLabel}>Temp</Text>
                <Text style={styles.vitalValue}>{record.vital_signs.temperature}°F</Text>
              </View>
              <View style={styles.vitalItem}>
                <Text style={styles.vitalLabel}>O₂</Text>
                <Text style={styles.vitalValue}>{record.vital_signs.oxygen_saturation}%</Text>
              </View>
            </View>
          </View>
        )}

        {record.notes && (
          <View style={styles.notesContainer}>
            <Ionicons name="document-text" size={14} color="#718096" />
            <Text style={styles.notesText}>{record.notes}</Text>
          </View>
        )}
      </View>

      {showActions && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="download" size={16} color="#3182CE" />
            <Text style={styles.actionText}>Download</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share" size={16} color="#38A169" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="print" size={16} color="#805AD5" />
            <Text style={styles.actionText}>Print</Text>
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
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  typeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  dateText: {
    fontSize: 12,
    color: '#718096',
  },
  content: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
  diagnosisContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#FED7D7',
    borderRadius: 6,
  },
  diagnosisText: {
    fontSize: 12,
    color: '#E53E3E',
    marginLeft: 6,
    flex: 1,
    fontWeight: '500',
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
  treatmentContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#F0FFF4',
    borderRadius: 6,
  },
  treatmentText: {
    fontSize: 12,
    color: '#38A169',
    marginLeft: 6,
    flex: 1,
  },
  medicationsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#FAF5FF',
    borderRadius: 6,
  },
  medicationsText: {
    fontSize: 12,
    color: '#805AD5',
    marginLeft: 6,
    flex: 1,
  },
  vitalsContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#F7FAFC',
    borderRadius: 8,
  },
  vitalsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 8,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  vitalItem: {
    alignItems: 'center',
    minWidth: 60,
  },
  vitalLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#718096',
    marginBottom: 2,
  },
  vitalValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2D3748',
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


