// Comprehensive Hospital Management Data System

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'patient' | 'doctor' | 'nurse' | 'admin';
  phone?: string;
  date_of_birth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  emergency_contact?: string;
  insurance_info?: string;
  created_at: string;
  updated_at: string;
}

export interface Doctor extends User {
  specialty: string;
  department: string;
  license_number: string;
  experience_years: number;
  education: string[];
  certifications: string[];
  availability: {
    monday: { start: string; end: string; available: boolean };
    tuesday: { start: string; end: string; available: boolean };
    wednesday: { start: string; end: string; available: boolean };
    thursday: { start: string; end: string; available: boolean };
    friday: { start: string; end: string; available: boolean };
    saturday: { start: string; end: string; available: boolean };
    sunday: { start: string; end: string; available: boolean };
  };
  rating: number;
  total_patients: number;
}

export interface Nurse extends User {
  department: string;
  license_number: string;
  experience_years: number;
  certifications: string[];
  assigned_patients: string[];
  shift: 'morning' | 'afternoon' | 'night';
}

export interface Patient extends User {
  blood_type?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  height?: number; // in cm
  weight?: number; // in kg
  allergies: string[];
  medical_history: string[];
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  insurance_provider?: string;
  insurance_number?: string;
  primary_doctor_id?: string;
  assigned_nurse_id?: string;
}

export interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  department: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  notes?: string;
  symptoms?: string;
  diagnosis?: string;
  treatment_plan?: string;
  created_at: string;
  updated_at: string;
}

export interface MedicalRecord {
  id: string;
  patient_id: string;
  doctor_id: string;
  date: string;
  type: 'consultation' | 'lab_test' | 'prescription' | 'surgery' | 'emergency';
  title: string;
  description: string;
  diagnosis?: string;
  treatment?: string;
  medications?: Medication[];
  lab_results?: LabResult[];
  vital_signs?: VitalSigns;
  attachments?: string[]; // URLs to files
  created_at: string;
  updated_at: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  prescribed_date: string;
  expiry_date?: string;
  status: 'active' | 'completed' | 'discontinued';
}

export interface LabResult {
  id: string;
  test_name: string;
  test_date: string;
  results: Record<string, { value: string; unit: string; normal_range: string; status: 'normal' | 'high' | 'low' }>;
  notes?: string;
  lab_name: string;
  doctor_id: string;
}

export interface VitalSigns {
  blood_pressure?: { systolic: number; diastolic: number };
  heart_rate?: number;
  temperature?: number;
  respiratory_rate?: number;
  oxygen_saturation?: number;
  weight?: number;
  height?: number;
  bmi?: number;
  recorded_at: string;
}

export interface Billing {
  id: string;
  patient_id: string;
  appointment_id?: string;
  items: BillingItem[];
  total_amount: number;
  insurance_coverage?: number;
  patient_responsibility: number;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  due_date: string;
  paid_date?: string;
  payment_method?: string;
  created_at: string;
  updated_at: string;
}

export interface BillingItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  category: 'consultation' | 'medication' | 'lab_test' | 'procedure' | 'room' | 'other';
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'appointment' | 'medical' | 'billing' | 'emergency' | 'general';
  is_read: boolean;
  action_url?: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  receiver_id: string;
  message: string;
  message_type: 'text' | 'image' | 'file' | 'voice';
  is_read: boolean;
  created_at: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  head_doctor_id?: string;
  total_doctors: number;
  total_nurses: number;
  total_patients: number;
  location: string;
  contact_number: string;
}

export interface Emergency {
  id: string;
  patient_id?: string;
  caller_name: string;
  caller_phone: string;
  location: string;
  emergency_type: 'medical' | 'trauma' | 'cardiac' | 'respiratory' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  status: 'pending' | 'dispatched' | 'in_transit' | 'arrived' | 'completed';
  ambulance_id?: string;
  assigned_doctor_id?: string;
  assigned_nurse_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Ambulance {
  id: string;
  vehicle_number: string;
  driver_name: string;
  driver_phone: string;
  status: 'available' | 'busy' | 'maintenance';
  current_location?: { lat: number; lng: number };
  current_emergency_id?: string;
}

// Sample data for development
const sampleData = {
  doctors: [
    {
      id: 'doc-1',
      email: 'dr.smith@hospital.com',
      full_name: 'Dr. John Smith',
      role: 'doctor' as const,
    specialty: 'Cardiology',
    department: 'Cardiology',
    license_number: 'MD123456',
      experience_years: 15,
      education: ['MBBS', 'MD Cardiology'],
      certifications: ['Board Certified Cardiologist'],
      availability: {
        monday: { start: '09:00', end: '17:00', available: true },
        tuesday: { start: '09:00', end: '17:00', available: true },
        wednesday: { start: '09:00', end: '17:00', available: true },
        thursday: { start: '09:00', end: '17:00', available: true },
        friday: { start: '09:00', end: '17:00', available: true },
        saturday: { start: '09:00', end: '13:00', available: true },
        sunday: { start: '00:00', end: '00:00', available: false },
      },
      rating: 4.8,
      total_patients: 1250,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
    },
    {
      id: 'doc-2',
      email: 'dr.johnson@hospital.com',
      full_name: 'Dr. Sarah Johnson',
      role: 'doctor' as const,
      specialty: 'Pediatrics',
      department: 'Pediatrics',
      license_number: 'MD789012',
    experience_years: 12,
      education: ['MBBS', 'MD Pediatrics'],
      certifications: ['Board Certified Pediatrician'],
      availability: {
        monday: { start: '08:00', end: '16:00', available: true },
        tuesday: { start: '08:00', end: '16:00', available: true },
        wednesday: { start: '08:00', end: '16:00', available: true },
        thursday: { start: '08:00', end: '16:00', available: true },
        friday: { start: '08:00', end: '16:00', available: true },
        saturday: { start: '08:00', end: '12:00', available: true },
        sunday: { start: '00:00', end: '00:00', available: false },
      },
      rating: 4.9,
      total_patients: 980,
      created_at: '2023-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  ],
  patients: [
    {
      id: 'patient-1',
      email: 'john.doe@email.com',
      full_name: 'John Doe',
      role: 'patient' as const,
      phone: '+94771234567',
      date_of_birth: '1985-06-15',
      gender: 'male' as const,
      address: '123 Main St, Colombo',
      blood_type: 'A+',
      height: 175,
      weight: 70,
      allergies: ['Penicillin'],
      medical_history: ['Hypertension', 'Diabetes Type 2'],
      emergency_contact_name: 'Jane Doe',
    emergency_contact_phone: '+94771234568',
      insurance_provider: 'Blue Cross',
      insurance_number: 'BC123456789',
      primary_doctor_id: 'doc-1',
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
    },
  ],
  appointments: [
  {
    id: 'apt-1',
    patient_id: 'patient-1',
      doctor_id: 'doc-1',
    department: 'Cardiology',
    date: '2024-01-15',
    time: '10:00',
      status: 'confirmed' as const,
      type: 'consultation' as const,
    notes: 'Follow-up appointment for heart condition',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
  },
  ],
  medical_records: [
  {
      id: 'record-1',
    patient_id: 'patient-1',
      doctor_id: 'doc-1',
    date: '2024-01-10',
      type: 'consultation' as const,
      title: 'Cardiac Consultation',
      description: 'Patient complained of chest pain and shortness of breath',
      diagnosis: 'Angina pectoris',
      treatment: 'Prescribed nitroglycerin and lifestyle modifications',
    vital_signs: {
        blood_pressure: { systolic: 140, diastolic: 90 },
      heart_rate: 85,
        temperature: 37.2,
        respiratory_rate: 18,
      oxygen_saturation: 98,
        weight: 70,
      height: 175,
        bmi: 22.9,
        recorded_at: '2024-01-10T10:00:00Z',
    },
    created_at: '2024-01-10T10:00:00Z',
      updated_at: '2024-01-10T10:00:00Z',
  },
  ],
  departments: [
  {
    id: 'dept-1',
    name: 'Cardiology',
      description: 'Specialized in heart and cardiovascular system',
      head_doctor_id: 'doc-1',
      total_doctors: 8,
      total_nurses: 12,
      total_patients: 45,
      location: 'Floor 3, Wing A',
      contact_number: '+94771234569',
  },
  {
    id: 'dept-2',
      name: 'Pediatrics',
      description: 'Specialized in children\'s health',
      head_doctor_id: 'doc-2',
      total_doctors: 6,
      total_nurses: 10,
      total_patients: 38,
      location: 'Floor 2, Wing B',
      contact_number: '+94771234570',
    },
  ],
};

export { sampleData };

