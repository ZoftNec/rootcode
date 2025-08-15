import { useEffect } from 'react';
import { router } from 'expo-router';
import { useSupabaseAuth } from '../contexts/SupabaseAuthContext';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function Index() {
  const { user, userProfile, loading } = useSupabaseAuth();

  useEffect(() => {
    if (loading) return; // Wait for auth state to load

    if (!user) {
      // User not logged in, go to role selection
      router.replace('/role-selection');
    } else if (userProfile) {
      // User is logged in, route based on role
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
    } else {
      // User logged in but no profile, go to role selection
      router.replace('/role-selection');
    }
  }, [user, userProfile, loading]);

  // Show loading screen while checking auth state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
  },
}); 