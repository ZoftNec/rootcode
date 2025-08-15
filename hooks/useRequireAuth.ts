import { router } from 'expo-router';
import { useEffect } from 'react';
import { useSupabaseAuth } from '../contexts/SupabaseAuthContext';
import { Tables } from '../lib/supabase';

type Role = Tables<'users'>['role'];

export function useRequireAuth(allowedRoles?: Role[]) {
  const { user, userProfile, loading } = useSupabaseAuth();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/role-selection');
      return;
    }

    if (!userProfile) {
      // Profile not loaded yet; let upstream logic handle routing once available
      return;
    }

    if (allowedRoles && !allowedRoles.includes(userProfile.role)) {
      // Redirect to the correct dashboard for current role
      switch (userProfile.role) {
        case 'patient':
          router.replace('/patient-dash');
          break;
        case 'doctor':
          router.replace('/doctor-dash');
          break;
        case 'nurse':
          router.replace('/nurse-dash');
          break;
        case 'admin':
          router.replace('/admin-dash');
          break;
        default:
          router.replace('/role-selection');
      }
    }
  }, [user, userProfile, loading, allowedRoles]);

  return { user, userProfile, loading };
}


