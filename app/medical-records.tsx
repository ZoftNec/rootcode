import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function MedicalRecordsScreen() {
  const [activeTab, setActiveTab] = useState('overview');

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
          onPress={() => setActiveTab('overview')}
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
        {/* Vital Signs Trends */}
        <View style={styles.trendsCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="trending-up" size={20} color="#000" />
            <Text style={styles.cardTitle}>Vital Signs Trends</Text>
          </View>
          <Text style={styles.cardSubtitle}>Your health metrics over time</Text>
          
          <View style={styles.vitalSigns}>
            <View style={styles.vitalItem}>
              <View style={styles.vitalLeft}>
                <Ionicons name="heart" size={20} color="#E53E3E" />
                <Text style={styles.vitalText}>Heart Rate</Text>
              </View>
              <View style={styles.vitalRight}>
                <Text style={styles.vitalValue}>72 bpm</Text>
                <Ionicons name="trending-up" size={16} color="#48BB78" />
              </View>
            </View>
            
            <View style={styles.vitalItem}>
              <View style={styles.vitalLeft}>
                <Ionicons name="pulse" size={20} color="#3182CE" />
                <Text style={styles.vitalText}>Blood Pressure</Text>
              </View>
              <View style={styles.vitalRight}>
                <Text style={styles.vitalValue}>120 mmHg</Text>
                <Ionicons name="trending-down" size={16} color="#E53E3E" />
              </View>
            </View>
            
            <View style={styles.vitalItem}>
              <View style={styles.vitalLeft}>
                <Ionicons name="thermometer" size={20} color="#FF6B35" />
                <Text style={styles.vitalText}>Temperature</Text>
              </View>
              <View style={styles.vitalRight}>
                <Text style={styles.vitalValue}>98.6°C</Text>
                <Ionicons name="warning" size={16} color="#E53E3E" />
              </View>
            </View>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activityCard}>
          <Text style={styles.cardTitle}>Recent Activity</Text>
          
          <View style={styles.activityItem}>
            <View style={styles.activityLeft}>
              <Ionicons name="document-text" size={20} color="#3182CE" />
              <Text style={styles.activityText}>New prescription uploaded</Text>
            </View>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>
          
          <View style={styles.activityItem}>
            <View style={styles.activityLeft}>
              <Ionicons name="analytics" size={20} color="#48BB78" />
              <Text style={styles.activityText}>Lab results available</Text>
            </View>
            <Text style={styles.activityTime}>1 day ago</Text>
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
  trendsCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 25,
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
    alignItems: 'center',
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginLeft: 10,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 20,
  },
  vitalSigns: {
    gap: 15,
  },
  vitalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  vitalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitalText: {
    fontSize: 16,
    color: '#2D3748',
    marginLeft: 15,
  },
  vitalRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  vitalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
  },
  activityCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activityText: {
    fontSize: 16,
    color: '#2D3748',
    marginLeft: 15,
  },
  activityTime: {
    fontSize: 14,
    color: '#718096',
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