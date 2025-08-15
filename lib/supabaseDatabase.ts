import { supabase, Tables, InsertDto, UpdateDto } from './supabase';

// Supabase Database Service Class
export class SupabaseDatabaseService {
  // User Management
  static async createUser(userData: InsertDto<'users'>): Promise<string> {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getUserById(userId: string): Promise<Tables<'users'> | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // No rows returned
      throw error;
    }
    return data;
  }

  static async updateUser(userId: string, updates: UpdateDto<'users'>): Promise<void> {
    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId);

    if (error) throw error;
  }

  static async getUsersByRole(role: Tables<'users'>['role']): Promise<Tables<'users'>[]> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('role', role);

    if (error) throw error;
    return data || [];
  }

  // Doctor Management
  static async createDoctor(doctorData: InsertDto<'users'>): Promise<string> {
    return this.createUser({ ...doctorData, role: 'doctor' });
  }

  static async getDoctorById(doctorId: string): Promise<Tables<'users'> | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', doctorId)
      .eq('role', 'doctor')
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getDoctorsByDepartment(department: string): Promise<Tables<'users'>[]> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'doctor')
      .eq('department', department);

    if (error) throw error;
    return data || [];
  }

  static async updateDoctor(doctorId: string, updates: UpdateDto<'users'>): Promise<void> {
    return this.updateUser(doctorId, updates);
  }

  // Patient Management
  static async createPatient(patientData: InsertDto<'users'>): Promise<string> {
    return this.createUser({ ...patientData, role: 'patient' });
  }

  static async getPatientById(patientId: string): Promise<Tables<'users'> | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', patientId)
      .eq('role', 'patient')
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getPatientsByDoctor(doctorId: string): Promise<Tables<'users'>[]> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'patient')
      .eq('primary_doctor_id', doctorId);

    if (error) throw error;
    return data || [];
  }

  static async updatePatient(patientId: string, updates: UpdateDto<'users'>): Promise<void> {
    return this.updateUser(patientId, updates);
  }

  // Appointment Management
  static async createAppointment(appointmentData: InsertDto<'appointments'>): Promise<string> {
    const { data, error } = await supabase
      .from('appointments')
      .insert(appointmentData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getAppointmentById(appointmentId: string): Promise<Tables<'appointments'> | null> {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('id', appointmentId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getAppointmentsByPatient(patientId: string): Promise<Tables<'appointments'>[]> {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('patient_id', patientId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async getAppointmentsByDoctor(doctorId: string): Promise<Tables<'appointments'>[]> {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('doctor_id', doctorId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async getAppointmentsByDate(date: string): Promise<Tables<'appointments'>[]> {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('date', date)
      .order('time', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  static async updateAppointment(appointmentId: string, updates: UpdateDto<'appointments'>): Promise<void> {
    const { error } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', appointmentId);

    if (error) throw error;
  }

  static async deleteAppointment(appointmentId: string): Promise<void> {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', appointmentId);

    if (error) throw error;
  }

  // Medical Records Management
  static async createMedicalRecord(recordData: InsertDto<'medical_records'>): Promise<string> {
    const { data, error } = await supabase
      .from('medical_records')
      .insert(recordData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getMedicalRecordById(recordId: string): Promise<Tables<'medical_records'> | null> {
    const { data, error } = await supabase
      .from('medical_records')
      .select('*')
      .eq('id', recordId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getMedicalRecordsByPatient(patientId: string): Promise<Tables<'medical_records'>[]> {
    const { data, error } = await supabase
      .from('medical_records')
      .select('*')
      .eq('patient_id', patientId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async updateMedicalRecord(recordId: string, updates: UpdateDto<'medical_records'>): Promise<void> {
    const { error } = await supabase
      .from('medical_records')
      .update(updates)
      .eq('id', recordId);

    if (error) throw error;
  }

  // Billing Management
  static async createBilling(billingData: InsertDto<'billing'>): Promise<string> {
    const { data, error } = await supabase
      .from('billing')
      .insert(billingData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getBillingById(billingId: string): Promise<Tables<'billing'> | null> {
    const { data, error } = await supabase
      .from('billing')
      .select('*')
      .eq('id', billingId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getBillingByPatient(patientId: string): Promise<Tables<'billing'>[]> {
    const { data, error } = await supabase
      .from('billing')
      .select('*')
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async updateBilling(billingId: string, updates: UpdateDto<'billing'>): Promise<void> {
    const { error } = await supabase
      .from('billing')
      .update(updates)
      .eq('id', billingId);

    if (error) throw error;
  }

  // Notification Management
  static async createNotification(notificationData: InsertDto<'notifications'>): Promise<string> {
    const { data, error } = await supabase
      .from('notifications')
      .insert(notificationData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getNotificationsByUser(userId: string): Promise<Tables<'notifications'>[]> {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async markNotificationAsRead(notificationId: string): Promise<void> {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId);

    if (error) throw error;
  }

  // Chat Management
  static async sendMessage(messageData: InsertDto<'chat_messages'>): Promise<string> {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert(messageData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getChatMessages(userId1: string, userId2: string): Promise<Tables<'chat_messages'>[]> {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .or(`and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1})`)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  static async markMessageAsRead(messageId: string): Promise<void> {
    const { error } = await supabase
      .from('chat_messages')
      .update({ is_read: true })
      .eq('id', messageId);

    if (error) throw error;
  }

  // Department Management
  static async createDepartment(departmentData: InsertDto<'departments'>): Promise<string> {
    const { data, error } = await supabase
      .from('departments')
      .insert(departmentData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getDepartmentById(departmentId: string): Promise<Tables<'departments'> | null> {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .eq('id', departmentId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getAllDepartments(): Promise<Tables<'departments'>[]> {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  // Emergency Management
  static async createEmergency(emergencyData: InsertDto<'emergencies'>): Promise<string> {
    const { data, error } = await supabase
      .from('emergencies')
      .insert(emergencyData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getEmergencyById(emergencyId: string): Promise<Tables<'emergencies'> | null> {
    const { data, error } = await supabase
      .from('emergencies')
      .select('*')
      .eq('id', emergencyId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getActiveEmergencies(): Promise<Tables<'emergencies'>[]> {
    const { data, error } = await supabase
      .from('emergencies')
      .select('*')
      .in('status', ['pending', 'dispatched', 'in_transit'])
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async updateEmergency(emergencyId: string, updates: UpdateDto<'emergencies'>): Promise<void> {
    const { error } = await supabase
      .from('emergencies')
      .update(updates)
      .eq('id', emergencyId);

    if (error) throw error;
  }

  // Ambulance Management
  static async createAmbulance(ambulanceData: InsertDto<'ambulances'>): Promise<string> {
    const { data, error } = await supabase
      .from('ambulances')
      .insert(ambulanceData)
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  }

  static async getAmbulanceById(ambulanceId: string): Promise<Tables<'ambulances'> | null> {
    const { data, error } = await supabase
      .from('ambulances')
      .select('*')
      .eq('id', ambulanceId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async getAvailableAmbulances(): Promise<Tables<'ambulances'>[]> {
    const { data, error } = await supabase
      .from('ambulances')
      .select('*')
      .eq('status', 'available');

    if (error) throw error;
    return data || [];
  }

  static async updateAmbulance(ambulanceId: string, updates: UpdateDto<'ambulances'>): Promise<void> {
    const { error } = await supabase
      .from('ambulances')
      .update(updates)
      .eq('id', ambulanceId);

    if (error) throw error;
  }

  // Real-time Listeners
  static subscribeToUser(userId: string, callback: (user: Tables<'users'> | null) => void) {
    return supabase
      .channel(`user-${userId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'users',
        filter: `id=eq.${userId}`
      }, (payload) => {
        if (payload.eventType === 'DELETE') {
          callback(null);
        } else {
          callback(payload.new as Tables<'users'>);
        }
      })
      .subscribe();
  }

  static subscribeToAppointments(userId: string, userRole: string, callback: (appointments: Tables<'appointments'>[]) => void) {
    let filter = '';
    if (userRole === 'patient') {
      filter = `patient_id=eq.${userId}`;
    } else if (userRole === 'doctor') {
      filter = `doctor_id=eq.${userId}`;
    }

    return supabase
      .channel(`appointments-${userId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'appointments',
        filter: filter
      }, () => {
        // Refetch appointments when changes occur
        if (userRole === 'patient') {
          this.getAppointmentsByPatient(userId).then(callback);
        } else if (userRole === 'doctor') {
          this.getAppointmentsByDoctor(userId).then(callback);
        }
      })
      .subscribe();
  }

  static subscribeToNotifications(userId: string, callback: (notifications: Tables<'notifications'>[]) => void) {
    return supabase
      .channel(`notifications-${userId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`
      }, () => {
        // Refetch notifications when changes occur
        this.getNotificationsByUser(userId).then(callback);
      })
      .subscribe();
  }

  static subscribeToChatMessages(userId1: string, userId2: string, callback: (messages: Tables<'chat_messages'>[]) => void) {
    return supabase
      .channel(`chat-${userId1}-${userId2}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'chat_messages',
        filter: `or(and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1}))`
      }, () => {
        // Refetch messages when changes occur
        this.getChatMessages(userId1, userId2).then(callback);
      })
      .subscribe();
  }
}
