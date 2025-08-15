import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function MedicalRecordsRxScreen() {
  const [activeTab, setActiveTab] = useState('rx');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="calendar" size={24} color="#FF6B35" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.titleButton}>
          <Text style={styles.titleText}>Medical Records</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileIcon}>
          <Ionicons name="person" size={24} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      {/* Upload Button */}
      <View style={styles.uploadSection}>
        <TouchableOpacity style={styles.uploadButton}>
          <Text style={styles.uploadText}>Upload New Document</Text>
          <Ionicons name="cloud-upload" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
          onPress={() => router.push('/medical-records')}
        >
          <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
            Overview
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'rx' && styles.activeTab]}
          onPress={() => setActiveTab('rx')}
        >
          <Text style={[styles.tabText, activeTab === 'rx' && styles.activeTabText]}>
            Rx
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'lab' && styles.activeTab]}
          onPress={() => router.push('/medical-records-lab')}
        >
          <Text style={[styles.tabText, activeTab === 'lab' && styles.activeTabText]}>
            Lab
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'trends' && styles.activeTab]}
          onPress={() => setActiveTab('trends')}
        >
          <Text style={[styles.tabText, activeTab === 'trends' && styles.activeTabText]}>
            Trends
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Prescription Cards */}
        <View style={styles.prescriptionsList}>
          {/* Active Prescription */}
          <View style={styles.prescriptionCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="document-text" size={24} color="#FF6B35" />
              <View style={styles.cardInfo}>
                <Text style={styles.prescriptionTitle}>Prescription - 2024-01-10</Text>
                <Text style={styles.doctorName}>Dr. Sarah Johnson</Text>
              </View>
            </View>
            
            <View style={styles.medicationsSection}>
              <Text style={styles.medicationsTitle}>Medications (2)</Text>
              <View style={styles.medicationItem}>
                <Text style={styles.medicationText}>Paracetamol 500mg - 2x daily</Text>
              </View>
              <View style={styles.medicationItem}>
                <Text style={styles.medicationText}>Vitamin C 1000mg - 1x daily</Text>
              </View>
            </View>
            
            <View style={styles.statusSection}>
              <TouchableOpacity style={styles.activeStatus}>
                <Text style={styles.statusText}>Active</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Completed Prescription */}
          <View style={styles.prescriptionCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="document-text" size={24} color="#FF6B35" />
              <View style={styles.cardInfo}>
                <Text style={styles.prescriptionTitle}>Prescription - 2024-01-05</Text>
                <Text style={styles.doctorName}>Dr. Heshan Dharmasira</Text>
              </View>
            </View>
            
            <View style={styles.medicationsSection}>
              <Text style={styles.medicationsTitle}>Medications (2)</Text>
              <View style={styles.medicationItem}>
                <Text style={styles.medicationText}>Paracetamol 500mg - 2x daily</Text>
              </View>
              <View style={styles.medicationItem}>
                <Text style={styles.medicationText}>Vitamin C 1000mg - 1x daily</Text>
              </View>
            </View>
            
            <View style={styles.statusSection}>
              <TouchableOpacity style={styles.completedStatus}>
                <Text style={styles.statusText}>Completed</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Ionicons name="grid" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/patient-chat-main')}
        >
          <Ionicons name="clipboard" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/appointments')}
        >
          <Ionicons name="calendar" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="settings" size={24} color="#000" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6B35',
  },
  titleButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  titleText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  uploadButton: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
  },
  uploadText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginHorizontal: 5,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
  },
  tabText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#2D3748',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#000',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  prescriptionsList: {
    paddingHorizontal: 20,
    gap: 15,
  },
  prescriptionCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  cardInfo: {
    marginLeft: 15,
    flex: 1,
  },
  prescriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 5,
  },
  doctorName: {
    fontSize: 14,
    color: '#718096',
  },
  medicationsSection: {
    marginBottom: 15,
  },
  medicationsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 10,
  },
  medicationItem: {
    paddingVertical: 5,
  },
  medicationText: {
    fontSize: 14,
    color: '#4A5568',
  },
  statusSection: {
    alignItems: 'flex-end',
  },
  activeStatus: {
    backgroundColor: '#3182CE',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  completedStatus: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FF6B35',
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    padding: 10,
  },
  activeNavItem: {
    backgroundColor: '#FFF',
    borderRadius: 20,
  },
}); 