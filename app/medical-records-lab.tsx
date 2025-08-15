import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function MedicalRecordsLabScreen() {
  const [activeTab, setActiveTab] = useState('lab');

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
          onPress={() => router.push('/medical-records-rx')}
        >
          <Text style={[styles.tabText, activeTab === 'rx' && styles.activeTabText]}>
            Rx
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'lab' && styles.activeTab]}
          onPress={() => setActiveTab('lab')}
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
        {/* Lab Results */}
        <View style={styles.labResultsList}>
          {/* Complete Blood Count */}
          <View style={styles.labSection}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionLeft}>
                <Ionicons name="analytics" size={20} color="#48BB78" />
                <Text style={styles.sectionTitle}>Complete Blood Count</Text>
              </View>
              <View style={styles.sectionRight}>
                <TouchableOpacity style={styles.normalStatus}>
                  <Text style={styles.statusText}>Normal</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewButton}>
                  <Ionicons name="eye" size={16} color="#718096" />
                  <Text style={styles.viewText}>View</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.testResults}>
              <View style={styles.testItem}>
                <Text style={styles.testName}>Hemoglobin</Text>
                <Text style={styles.testDate}>2024-01-12</Text>
                <Text style={styles.testValue}>14.2 g/dL</Text>
              </View>
              
              <View style={styles.testItem}>
                <Text style={styles.testName}>White Blood Cells</Text>
                <Text style={styles.testRange}>Range: 12.0-16.0</Text>
                <Text style={styles.testValue}>7.8 ×10³/μL</Text>
              </View>
              
              <View style={styles.testItem}>
                <Text style={styles.testName}>Platelets</Text>
                <Text style={styles.testRange}>Range: 4.0-11.0</Text>
                <Text style={styles.testValue}>350 ×10³/μL</Text>
              </View>
            </View>
          </View>

          {/* Lipid Panel */}
          <View style={styles.labSection}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionLeft}>
                <Ionicons name="analytics" size={20} color="#48BB78" />
                <Text style={styles.sectionTitle}>Lipid Panel</Text>
              </View>
              <View style={styles.sectionRight}>
                <TouchableOpacity style={styles.warningStatus}>
                  <Text style={styles.statusText}>warning</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewButton}>
                  <Ionicons name="eye" size={16} color="#718096" />
                  <Text style={styles.viewText}>View</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.testResults}>
              <View style={styles.testItem}>
                <Text style={styles.testName}>Total Cholesterol</Text>
                <Text style={styles.testDate}>2024-01-12</Text>
                <Text style={styles.testValueWarning}>220 mg/dL</Text>
              </View>
              
              <View style={styles.testItem}>
                <Text style={styles.testName}>HDL Cholesterol</Text>
                <Text style={styles.testRange}>Range: &lt;200</Text>
                <Text style={styles.testValue}>45 mg/dL</Text>
              </View>
              
              <View style={styles.testItem}>
                <Text style={styles.testName}>LDL Cholesterol</Text>
                <Text style={styles.testRange}>Range: &gt;40</Text>
                <Text style={styles.testValueWarning}>140 mg/dL</Text>
              </View>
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
  labResultsList: {
    paddingHorizontal: 20,
    gap: 20,
  },
  labSection: {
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
    marginLeft: 10,
  },
  sectionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  normalStatus: {
    backgroundColor: '#48BB78',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  warningStatus: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    gap: 5,
  },
  viewText: {
    color: '#718096',
    fontSize: 12,
    fontWeight: '500',
  },
  testResults: {
    gap: 12,
  },
  testItem: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3182CE',
  },
  testName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 4,
  },
  testDate: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
  },
  testRange: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
  },
  testValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#48BB78',
  },
  testValueWarning: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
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