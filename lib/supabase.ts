import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Supabase configuration for MediFlow Hospital Management System
// Replace these with your actual Supabase project credentials
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://epibirefzvsgefmouvvl.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwaWJpcmVmenZzZ2VmbW91dnZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyMzcyMzUsImV4cCI6MjA3MDgxMzIzNX0.7NsTgic2xmpMr5gL_ZZC4u-0xBkMuslePl3TzUcewyI';

// Validate configuration
if (!supabaseUrl || supabaseUrl ==='https://epibirefzvsgefmouvvl.supabase.co') {
  console.warn('⚠️ Please set EXPO_PUBLIC_SUPABASE_URL in your environment variables');
}

if (!supabaseAnonKey || supabaseAnonKey === 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwaWJpcmVmenZzZ2VmbW91dnZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyMzcyMzUsImV4cCI6MjA3MDgxMzIzNX0.7NsTgic2xmpMr5gL_ZZC4u-0xBkMuslePl3TzUcewyI') {
  console.warn('⚠️ Please set EXPO_PUBLIC_SUPABASE_ANON_KEY in your environment variables');
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Test connection
export const testSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    if (error) {
      console.error('❌ Supabase connection failed:', error.message);
      return false;
    }
    console.log('✅ Supabase connection successful');
    return true;
  } catch (error) {
    console.error('❌ Supabase connection error:', error);
    return false;
  }
};

// Database types for TypeScript
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          nic?: string;
          full_name: string;
          role: 'patient' | 'doctor' | 'nurse' | 'admin';
          phone?: string;
          date_of_birth?: string;
          gender?: 'male' | 'female' | 'other';
          address?: string;
          blood_type?: string;
          height?: number;
          weight?: number;
          allergies?: string[];
          medical_history?: string[];
          emergency_contact_name?: string;
          emergency_contact_phone?: string;
          insurance_provider?: string;
          insurance_number?: string;
          primary_doctor_id?: string;
          assigned_nurse_id?: string;
          specialty?: string;
          department?: string;
          license_number?: string;
          experience_years?: number;
          education?: string[];
          certifications?: string[];
          availability?: any;
          rating?: number;
          total_patients?: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['users']['Row']>;
      };
      departments: {
        Row: {
          id: string;
          name: string;
          description: string;
          head_doctor_id: string;
          total_doctors: number;
          total_nurses: number;
          total_patients: number;
          location: string;
          contact_number: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['departments']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['departments']['Row']>;
      };
      appointments: {
        Row: {
          id: string;
          patient_id: string;
          doctor_id: string;
          department: string;
          date: string;
          time: string;
          status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
          type: 'consultation' | 'emergency' | 'follow_up' | 'surgery';
          notes?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['appointments']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['appointments']['Row']>;
      };
      medical_records: {
        Row: {
          id: string;
          patient_id: string;
          doctor_id: string;
          date: string;
          type: 'consultation' | 'lab_test' | 'imaging' | 'surgery';
          title: string;
          description: string;
          diagnosis?: string;
          treatment?: string;
          vital_signs?: any;
          medications?: any[];
          lab_results?: any[];
          attachments?: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['medical_records']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['medical_records']['Row']>;
      };
      billing: {
        Row: {
          id: string;
          patient_id: string;
          appointment_id?: string;
          items: any[];
          total_amount: number;
          insurance_coverage?: number;
          patient_responsibility: number;
          status: 'pending' | 'paid' | 'overdue' | 'cancelled';
          due_date: string;
          paid_date?: string;
          payment_method?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['billing']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['billing']['Row']>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: 'appointment' | 'medical' | 'billing' | 'emergency' | 'general';
          is_read: boolean;
          action_url?: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['notifications']['Row']>;
      };
      chat_messages: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string;
          message: string;
          message_type: 'text' | 'image' | 'file';
          is_read: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['chat_messages']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['chat_messages']['Row']>;
      };
      emergencies: {
        Row: {
          id: string;
          patient_id: string;
          caller_name: string;
          caller_phone: string;
          location: string;
          emergency_type: 'medical' | 'trauma' | 'cardiac' | 'respiratory' | 'other';
          severity: 'low' | 'medium' | 'high' | 'critical';
          description: string;
          status: 'pending' | 'dispatched' | 'in_transit' | 'arrived' | 'completed';
          ambulance_id?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['emergencies']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['emergencies']['Row']>;
      };
      ambulances: {
        Row: {
          id: string;
          vehicle_number: string;
          driver_name: string;
          driver_phone: string;
          status: 'available' | 'busy' | 'maintenance';
          current_emergency_id?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['ambulances']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['ambulances']['Row']>;
      };
    };
  };
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type InsertDto<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type UpdateDto<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];
