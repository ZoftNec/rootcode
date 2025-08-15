import { AuthError, Session, User as SupabaseUser } from '@supabase/supabase-js';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { supabase, Tables } from '../lib/supabase';
import { SupabaseDatabaseService } from '../lib/supabaseDatabase';

interface SupabaseAuthContextType {
  user: SupabaseUser | null;
  session: Session | null;
  userProfile: Tables<'users'> | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: Partial<Tables<'users'>>) => Promise<{ error: AuthError | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Tables<'users'>>) => Promise<{ error: any }>;
  refreshProfile: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
}

const SupabaseAuthContext = createContext<SupabaseAuthContextType | undefined>(undefined);

export function SupabaseAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [userProfile, setUserProfile] = useState<Tables<'users'> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('🔐 Auth state changed:', event, session?.user?.email);
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          await fetchUserProfile(session.user.id);
        } else {
          setUserProfile(null);
        }
        
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserProfile = async (userId: string) => {
    try {
      console.log('📋 Fetching user profile for:', userId);
      const profile = await SupabaseDatabaseService.getUserById(userId);
      if (profile) {
        setUserProfile(profile);
        console.log('✅ User profile loaded:', profile.full_name, 'Role:', profile.role);
      } else {
        console.log('⚠️ No user profile found, creating one...');
        // Create or update a basic profile if none exists
        const basicProfile = {
          id: userId,
          email: user?.email || '',
          full_name: 'New User',
          role: 'patient' as const,
        };
        await supabase.from('users').upsert(basicProfile as any, { onConflict: 'id' });
        setUserProfile(basicProfile as any);
      }
    } catch (error) {
      console.error('❌ Error fetching user profile:', error);
      Alert.alert('Error', 'Failed to load user profile. Please try again.');
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchUserProfile(user.id);
    }
  };

  const signUp = async (email: string, password: string, userData: Partial<Tables<'users'>>) => {
    try {
      console.log('📝 Creating new user account...');
      
      // Create Supabase auth user
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData.full_name || 'New User',
            role: userData.role || 'patient',
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        // Create user profile in database
        const userProfileData: Partial<Tables<'users'>> = {
          id: data.user.id,
          email: data.user.email!,
          full_name: userData.full_name || 'New User',
          role: userData.role || 'patient',
          phone: userData.phone,
          date_of_birth: userData.date_of_birth,
          gender: userData.gender,
          address: userData.address,
          blood_type: userData.blood_type,
          height: userData.height,
          weight: userData.weight,
          allergies: userData.allergies || [],
          medical_history: userData.medical_history || [],
          emergency_contact_name: userData.emergency_contact_name,
          emergency_contact_phone: userData.emergency_contact_phone,
          insurance_provider: userData.insurance_provider,
          insurance_number: userData.insurance_number,
          primary_doctor_id: userData.primary_doctor_id,
          assigned_nurse_id: userData.assigned_nurse_id,
          specialty: userData.specialty,
          department: userData.department,
          license_number: userData.license_number,
          experience_years: userData.experience_years,
          education: userData.education || [],
          certifications: userData.certifications || [],
          availability: userData.availability,
          rating: userData.rating,
          total_patients: userData.total_patients,
        };

        // Upsert to avoid conflicts with the auth trigger inserting a default row
        await supabase.from('users').upsert(userProfileData as any, { onConflict: 'id' });
        console.log('✅ User profile created successfully');
        
        // Set the profile immediately
        setUserProfile(userProfileData as any);
      }

      return { error: null };
    } catch (error) {
      console.error('❌ Error creating user:', error);
      return { error: error as AuthError };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      console.log('🔑 Signing in user...');
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      console.log('✅ User signed in successfully');
      return { error: null };
    } catch (error) {
      console.error('❌ Error signing in:', error);
      return { error: error as AuthError };
    }
  };

  const signOut = async () => {
    try {
      console.log('🚪 Signing out user...');
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      // Clear local state
      setUserProfile(null);
      console.log('✅ User signed out successfully');
    } catch (error) {
      console.error('❌ Error signing out:', error);
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<Tables<'users'>>) => {
    try {
      if (!user) throw new Error('No user logged in');

      console.log('📝 Updating user profile...');
      await SupabaseDatabaseService.updateUser(user.id, updates);
      await fetchUserProfile(user.id);
      console.log('✅ User profile updated successfully');
      return { error: null };
    } catch (error) {
      console.error('❌ Error updating profile:', error);
      return { error };
    }
  };

  const resetPassword = async (email: string) => {
    try {
      console.log('🔑 Sending password reset email...');
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'mediflow://reset-password',
      });

      if (error) throw error;

      console.log('✅ Password reset email sent');
      return { error: null };
    } catch (error) {
      console.error('❌ Error sending password reset:', error);
      return { error: error as AuthError };
    }
  };

  const value = {
    user,
    session,
    userProfile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    refreshProfile,
    resetPassword,
  };

  return (
    <SupabaseAuthContext.Provider value={value}>
      {children}
    </SupabaseAuthContext.Provider>
  );
}

export function useSupabaseAuth() {
  const context = useContext(SupabaseAuthContext);
  if (context === undefined) {
    throw new Error('useSupabaseAuth must be used within a SupabaseAuthProvider');
  }
  return context;
}
