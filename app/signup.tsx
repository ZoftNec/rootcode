import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSupabaseAuth } from '../contexts/SupabaseAuthContext';
import { Tables } from '../lib/supabase';
import { SupabaseDatabaseService } from '../lib/supabaseDatabase';

export default function SignupScreen() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    // Patient specific
    bloodType: '',
    height: '',
    weight: '',
    allergies: '',
    medicalHistory: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    insuranceProvider: '',
    insuranceNumber: '',
    primaryDoctorId: '',
    // Staff specific
    department: '',
    // Doctor/Nurse specific
    experienceYears: '',
    certifications: '',
    // Doctor specific
    specialty: '',
    licenseNumber: '',
    education: '',
  });
  const [selectedRole, setSelectedRole] = useState<'patient' | 'doctor' | 'nurse' | 'admin'>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [departments, setDepartments] = useState<Tables<'departments'>[]>([]);
  const [showDepartmentModal, setShowDepartmentModal] = useState(false);

  const { signUp } = useSupabaseAuth();

  const roles = [
    { id: 'patient', title: 'Patient', icon: 'person', color: '#FF6B35' },
    { id: 'doctor', title: 'Doctor', icon: 'medical', color: '#2D3748' },
    { id: 'nurse', title: 'Nurse', icon: 'fitness', color: '#38A169' },
    { id: 'admin', title: 'Admin', icon: 'settings', color: '#805AD5' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    // NIC optional for now (no column in DB). Validate only if provided.
    // if (formData.nic && !/^\d{9}[VX]$/.test(formData.nic.toUpperCase())) {
    //   newErrors.nic = 'Please enter a valid NIC (e.g., 123456789V)';
    // }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^(\+94|0)?[1-9][0-9]{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid Sri Lankan phone number';
    }

    if (!phoneVerified) {
      newErrors.phone = 'Please verify your phone number';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    // Role-specific validation
    if (selectedRole === 'patient') {
      if (!formData.emergencyContactName.trim()) {
        newErrors.emergencyContactName = 'Emergency contact name is required';
      }
      if (!formData.emergencyContactPhone.trim()) {
        newErrors.emergencyContactPhone = 'Emergency contact phone is required';
      } else if (!/^(\+94|0)?[1-9][0-9]{8}$/.test(formData.emergencyContactPhone.replace(/\s/g, ''))) {
        newErrors.emergencyContactPhone = 'Please enter a valid phone number';
      }
    }
    if (selectedRole === 'doctor') {
      if (!formData.specialty.trim()) newErrors.specialty = 'Specialty is required';
      if (!formData.department.trim()) newErrors.department = 'Department is required';
      if (!formData.licenseNumber.trim()) newErrors.licenseNumber = 'License number is required';
    }
    if (selectedRole === 'nurse') {
      if (!formData.department.trim()) newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOTP = () => {
    if (!formData.phone.trim()) {
      Alert.alert('Error', 'Please enter a phone number first');
      return;
    }
    
    if (!/^(\+94|0)?[1-9][0-9]{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      Alert.alert('Error', 'Please enter a valid Sri Lankan phone number');
      return;
    }

    setShowOtpModal(true);
    Alert.alert('OTP Sent', 'A verification code has been sent to your phone number');
  };

  const handleVerifyOTP = () => {
    if (otpCode === '123456') {
      setPhoneVerified(true);
      setShowOtpModal(false);
      setOtpCode('');
      Alert.alert('Success', 'Phone number verified successfully!');
    } else {
      Alert.alert('Error', 'Invalid OTP code. Please try again.');
    }
  };

  const handleDateSelect = (date: Date) => {
    const formattedDate = date.toISOString().split('T')[0];
    updateFormData('dateOfBirth', formattedDate);
    setShowDatePicker(false);
  };

  useEffect(() => {
    // Load departments for selection
    SupabaseDatabaseService.getAllDepartments()
      .then(setDepartments)
      .catch(() => {});
  }, []);

  const handleSignup = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const parsedHeight = formData.height ? parseInt(formData.height, 10) : undefined;
      const parsedWeight = formData.weight ? parseInt(formData.weight, 10) : undefined;
      const parsedExperience = formData.experienceYears ? parseInt(formData.experienceYears, 10) : undefined;

      const userData: Partial<Tables<'users'>> = {
        full_name: formData.fullName,
        role: selectedRole,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        gender: (formData.gender as 'male' | 'female' | 'other') || undefined,
        address: formData.address || undefined,
        // Patient
        blood_type: formData.bloodType || undefined,
        height: parsedHeight,
        weight: parsedWeight,
        allergies: formData.allergies ? formData.allergies.split(',').map(s => s.trim()).filter(Boolean) : undefined,
        medical_history: formData.medicalHistory ? formData.medicalHistory.split(',').map(s => s.trim()).filter(Boolean) : undefined,
        emergency_contact_name: formData.emergencyContactName || undefined,
        emergency_contact_phone: formData.emergencyContactPhone || undefined,
        insurance_provider: formData.insuranceProvider || undefined,
        insurance_number: formData.insuranceNumber || undefined,
        primary_doctor_id: formData.primaryDoctorId || undefined,
        // Staff shared
        department: formData.department || undefined,
        // Doctor
        specialty: selectedRole === 'doctor' ? formData.specialty : undefined,
        license_number: selectedRole === 'doctor' ? formData.licenseNumber : undefined,
        experience_years: selectedRole !== 'patient' ? parsedExperience : undefined,
        education: selectedRole === 'doctor' && formData.education ? formData.education.split(',').map(s => s.trim()).filter(Boolean) : undefined,
        certifications: (selectedRole === 'doctor' || selectedRole === 'nurse') && formData.certifications ? formData.certifications.split(',').map(s => s.trim()).filter(Boolean) : undefined,
      };

      const { error } = await signUp(formData.email, formData.password, userData);
      
      if (error) {
        Alert.alert('Signup Error', error.message || 'Failed to create account. Please try again.');
      } else {
        Alert.alert(
          'Account Created',
          'Your account has been created successfully! Please check your email to verify your account.',
          [
            {
              text: 'OK',
              onPress: () => router.replace('/login'),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D3748" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color="#FFF" />
            </TouchableOpacity>
            <Ionicons name="medical" size={48} color="#FF6B35" />
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join our healthcare platform</Text>
          </View>

          {/* Role Selection */}
          <View style={styles.roleSection}>
            <Text style={styles.sectionTitle}>Select Your Role</Text>
            <View style={styles.roleGrid}>
              {roles.map((role) => (
                <TouchableOpacity
                  key={role.id}
                  style={[
                    styles.roleCard,
                    selectedRole === role.id && { borderColor: role.color, backgroundColor: `${role.color}10` }
                  ]}
                  onPress={() => setSelectedRole(role.id as any)}
                >
                  <Ionicons name={role.icon as any} size={24} color={role.color} />
                  <Text style={styles.roleText}>{role.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Signup Form */}
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Ionicons name="person" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.fullName && styles.inputError]}
                placeholder="Full Name"
                placeholderTextColor="#A0AEC0"
                value={formData.fullName}
                onChangeText={(value) => updateFormData('fullName', value)}
                autoCapitalize="words"
              />
            </View>
            {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}

            <View style={styles.inputContainer}>
              <Ionicons name="mail" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="Email Address"
                placeholderTextColor="#A0AEC0"
                value={formData.email}
                onChangeText={(value) => updateFormData('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="Password"
                placeholderTextColor="#A0AEC0"
                value={formData.password}
                onChangeText={(value) => updateFormData('password', value)}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#718096"
                />
              </TouchableOpacity>
            </View>
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.confirmPassword && styles.inputError]}
                placeholder="Confirm Password"
                placeholderTextColor="#A0AEC0"
                value={formData.confirmPassword}
                onChangeText={(value) => updateFormData('confirmPassword', value)}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#718096"
                />
              </TouchableOpacity>
            </View>
            {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

            {/* Phone Number with Verification */}
            <View style={styles.inputContainer}>
              <Ionicons name="call" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.phone && styles.inputError]}
                placeholder="Phone Number (e.g., 0771234567)"
                placeholderTextColor="#A0AEC0"
                value={formData.phone}
                onChangeText={(value) => updateFormData('phone', value)}
                keyboardType="phone-pad"
              />
              <TouchableOpacity
                style={[styles.verifyButton, phoneVerified && styles.verifyButtonSuccess]}
                onPress={handleSendOTP}
                disabled={phoneVerified}
              >
                <Ionicons 
                  name={phoneVerified ? "checkmark-circle" : "send"} 
                  size={16} 
                  color={phoneVerified ? "#38A169" : "#FF6B35"} 
                />
              </TouchableOpacity>
            </View>
            {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
            {phoneVerified && <Text style={styles.successText}>✓ Phone number verified</Text>}

            {/* Date of Birth with Calendar */}
            <TouchableOpacity
              style={[styles.inputContainer, styles.dateInputContainer]}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar" size={20} color="#718096" style={styles.inputIcon} />
              <Text style={[styles.dateInputText, !formData.dateOfBirth && styles.dateInputPlaceholder]}>
                {formData.dateOfBirth || 'Select Date of Birth'}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#718096" />
            </TouchableOpacity>
            {errors.dateOfBirth && <Text style={styles.errorText}>{errors.dateOfBirth}</Text>}

            <View style={styles.inputContainer}>
              <Ionicons name="person-circle" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.gender && styles.inputError]}
                placeholder="Gender (male/female/other)"
                placeholderTextColor="#A0AEC0"
                value={formData.gender}
                onChangeText={(value) => updateFormData('gender', value)}
                autoCapitalize="none"
              />
            </View>
            {errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}

            {/* Role-specific fields */}
            {selectedRole === 'patient' && (
              <>
                <View style={styles.inputContainer}>
                  <Ionicons name="water" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Blood Type (e.g., O+, A-)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.bloodType}
                    onChangeText={(value) => updateFormData('bloodType', value)}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="fitness" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Height (cm)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.height}
                    onChangeText={(value) => updateFormData('height', value.replace(/[^0-9]/g, ''))}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="barbell" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Weight (kg)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.weight}
                    onChangeText={(value) => updateFormData('weight', value.replace(/[^0-9]/g, ''))}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="alert-circle" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Allergies (comma separated)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.allergies}
                    onChangeText={(value) => updateFormData('allergies', value)}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="document-text" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Medical History (comma separated)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.medicalHistory}
                    onChangeText={(value) => updateFormData('medicalHistory', value)}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="person" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, errors.emergencyContactName && styles.inputError]}
                    placeholder="Emergency Contact Name"
                    placeholderTextColor="#A0AEC0"
                    value={formData.emergencyContactName}
                    onChangeText={(value) => updateFormData('emergencyContactName', value)}
                  />
                </View>
                {errors.emergencyContactName && <Text style={styles.errorText}>{errors.emergencyContactName}</Text>}

                <View style={styles.inputContainer}>
                  <Ionicons name="call" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, errors.emergencyContactPhone && styles.inputError]}
                    placeholder="Emergency Contact Phone"
                    placeholderTextColor="#A0AEC0"
                    value={formData.emergencyContactPhone}
                    onChangeText={(value) => updateFormData('emergencyContactPhone', value)}
                    keyboardType="phone-pad"
                  />
                </View>
                {errors.emergencyContactPhone && <Text style={styles.errorText}>{errors.emergencyContactPhone}</Text>}

                <View style={styles.inputContainer}>
                  <Ionicons name="card" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Insurance Provider (optional)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.insuranceProvider}
                    onChangeText={(value) => updateFormData('insuranceProvider', value)}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="card" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Insurance Number (optional)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.insuranceNumber}
                    onChangeText={(value) => updateFormData('insuranceNumber', value)}
                  />
                </View>
              </>
            )}

            {(selectedRole === 'doctor' || selectedRole === 'nurse') && (
              <>
                {selectedRole === 'doctor' && (
                  <View style={styles.inputContainer}>
                    <Ionicons name="medkit" size={20} color="#718096" style={styles.inputIcon} />
                    <TextInput
                      style={[styles.input, selectedRole === 'doctor' && errors.specialty && styles.inputError]}
                      placeholder="Specialty"
                      placeholderTextColor="#A0AEC0"
                      value={formData.specialty}
                      onChangeText={(value) => updateFormData('specialty', value)}
                    />
                  </View>
                )}

                {/* Department selector */}
                <TouchableOpacity
                  style={[styles.inputContainer, errors.department && styles.inputError]}
                  onPress={() => setShowDepartmentModal(true)}
                >
                  <Ionicons name="business" size={20} color="#718096" style={styles.inputIcon} />
                  <Text style={[styles.dateInputText, !formData.department && styles.dateInputPlaceholder]}>
                    {formData.department || 'Select Department'}
                  </Text>
                  <Ionicons name="chevron-down" size={20} color="#718096" />
                </TouchableOpacity>
                {errors.department && <Text style={styles.errorText}>{errors.department}</Text>}

                {selectedRole === 'doctor' && (
                  <View style={styles.inputContainer}>
                    <Ionicons name="id-card" size={20} color="#718096" style={styles.inputIcon} />
                    <TextInput
                      style={[styles.input, errors.licenseNumber && styles.inputError]}
                      placeholder="License Number"
                      placeholderTextColor="#A0AEC0"
                      value={formData.licenseNumber}
                      onChangeText={(value) => updateFormData('licenseNumber', value)}
                    />
                  </View>
                )}

                <View style={styles.inputContainer}>
                  <Ionicons name="hourglass" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Experience Years"
                    placeholderTextColor="#A0AEC0"
                    value={formData.experienceYears}
                    onChangeText={(value) => updateFormData('experienceYears', value.replace(/[^0-9]/g, ''))}
                    keyboardType="numeric"
                  />
                </View>

                {selectedRole === 'doctor' && (
                  <View style={styles.inputContainer}>
                    <Ionicons name="school" size={20} color="#718096" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Education (comma separated)"
                      placeholderTextColor="#A0AEC0"
                      value={formData.education}
                      onChangeText={(value) => updateFormData('education', value)}
                      multiline
                    />
                  </View>
                )}

                <View style={styles.inputContainer}>
                  <Ionicons name="ribbon" size={20} color="#718096" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Certifications (comma separated)"
                    placeholderTextColor="#A0AEC0"
                    value={formData.certifications}
                    onChangeText={(value) => updateFormData('certifications', value)}
                    multiline
                  />
                </View>
              </>
            )}

            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#718096" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Address (Optional)"
                placeholderTextColor="#A0AEC0"
                value={formData.address}
                onChangeText={(value) => updateFormData('address', value)}
                multiline
              />
            </View>

            <TouchableOpacity
              style={[styles.signupButton, loading && styles.signupButtonDisabled]}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.signupButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.datePickerContainer}>
            <View style={styles.datePickerHeader}>
              <Text style={styles.datePickerTitle}>Select Date of Birth</Text>
              <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                <Ionicons name="close" size={24} color="#2D3748" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.datePickerContent}>
              <Text style={styles.datePickerText}>
                Selected: {formData.dateOfBirth || 'No date selected'}
              </Text>
              <TouchableOpacity
                style={styles.datePickerButton}
                onPress={() => handleDateSelect(new Date(1990, 0, 1))}
              >
                <Text style={styles.datePickerButtonText}>Set to 1990-01-01</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.datePickerButton}
                onPress={() => handleDateSelect(new Date(1985, 5, 15))}
              >
                <Text style={styles.datePickerButtonText}>Set to 1985-06-15</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.datePickerButton}
                onPress={() => handleDateSelect(new Date(1995, 11, 25))}
              >
                <Text style={styles.datePickerButtonText}>Set to 1995-12-25</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Department Selector Modal */}
      <Modal
        visible={showDepartmentModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.datePickerContainer}>
            <View style={styles.datePickerHeader}>
              <Text style={styles.datePickerTitle}>Select Department</Text>
              <TouchableOpacity onPress={() => setShowDepartmentModal(false)}>
                <Ionicons name="close" size={24} color="#2D3748" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 300 }}>
              {departments.map((d) => (
                <TouchableOpacity
                  key={d.id}
                  style={styles.datePickerButton}
                  onPress={() => {
                    updateFormData('department', d.name);
                    setShowDepartmentModal(false);
                  }}
                >
                  <Text style={styles.datePickerButtonText}>{d.name}</Text>
                </TouchableOpacity>
              ))}
              {departments.length === 0 && (
                <Text style={{ textAlign: 'center', color: '#718096' }}>No departments found</Text>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* OTP Modal */}
      <Modal
        visible={showOtpModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.otpContainer}>
            <View style={styles.otpHeader}>
              <Text style={styles.otpTitle}>Verify Phone Number</Text>
              <TouchableOpacity onPress={() => setShowOtpModal(false)}>
                <Ionicons name="close" size={24} color="#2D3748" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.otpSubtitle}>
              Enter the 6-digit code sent to {formData.phone}
            </Text>
            
            <TextInput
              style={styles.otpInput}
              placeholder="Enter OTP"
              placeholderTextColor="#A0AEC0"
              value={otpCode}
              onChangeText={setOtpCode}
              keyboardType="numeric"
              maxLength={6}
            />
            
            <View style={styles.otpButtons}>
              <TouchableOpacity
                style={styles.otpButton}
                onPress={handleVerifyOTP}
              >
                <Text style={styles.otpButtonText}>Verify</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.otpButtonSecondary}
                onPress={() => setShowOtpModal(false)}
              >
                <Text style={styles.otpButtonSecondaryText}>Cancel</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.otpNote}>
              For demo purposes, use code: 123456
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D3748',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#A0AEC0',
    marginTop: 5,
  },
  roleSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  roleCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  roleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 8,
  },
  form: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#2D3748',
  },
  inputError: {
    borderColor: '#E53E3E',
  },
  errorText: {
    color: '#E53E3E',
    fontSize: 14,
    marginBottom: 10,
    marginLeft: 5,
  },
  successText: {
    color: '#38A169',
    fontSize: 14,
    marginBottom: 10,
    marginLeft: 5,
  },
  passwordToggle: {
    padding: 5,
  },
  verifyButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#FF6B35',
  },
  verifyButtonSuccess: {
    backgroundColor: '#F0FFF4',
    borderColor: '#38A169',
  },
  dateInputContainer: {
    justifyContent: 'space-between',
  },
  dateInputText: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#2D3748',
  },
  dateInputPlaceholder: {
    color: '#A0AEC0',
  },
  signupButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  signupButtonDisabled: {
    backgroundColor: '#A0AEC0',
  },
  signupButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#A0AEC0',
    fontSize: 16,
  },
  signInText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  datePickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  datePickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  datePickerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  datePickerContent: {
    alignItems: 'center',
  },
  datePickerText: {
    fontSize: 16,
    color: '#2D3748',
    marginBottom: 20,
  },
  datePickerButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  datePickerButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  // OTP Modal Styles
  otpContainer: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 350,
  },
  otpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  otpTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  otpSubtitle: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 20,
    textAlign: 'center',
  },
  otpInput: {
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 15,
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  otpButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  otpButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  otpButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  otpButtonSecondary: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  otpButtonSecondaryText: {
    color: '#2D3748',
    fontSize: 16,
    fontWeight: '600',
  },
  otpNote: {
    fontSize: 12,
    color: '#A0AEC0',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
