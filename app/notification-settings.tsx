import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationSettingsScreen() {
  const [activeTab, setActiveTab] = useState('settings');
  const [pushNotifications, setPushNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [labResultAlerts, setLabResultAlerts] = useState(false);
  const [appointmentReminders, setAppointmentReminders] = useState(true);
  const [medicationReminders, setMedicationReminders] = useState(true);
  const [healthTips, setHealthTips] = useState(true);
  const [emergencyAlerts, setEmergencyAlerts] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.titleButton}>
          <Text style={styles.titleText}>Notifications</Text>
        </TouchableOpacity>
        
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.urgentButton}>
            <Text style={styles.urgentText}>Urgent 1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.newButton}>
            <Text style={styles.newText}>New 10</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Bar */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.makeReadButton}>
          <Ionicons name="checkmark" size={20} color="#000" />
          <Text style={styles.makeReadText}>Make All as read (3)</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => router.push('/notifications')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
            All(33)
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'unread' && styles.activeTab]}
          onPress={() => setActiveTab('unread')}
        >
          <Text style={[styles.tabText, activeTab === 'unread' && styles.activeTabText]}>
            Unread(24)
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'settings' && styles.activeTab]}
          onPress={() => setActiveTab('settings')}
        >
          <Text style={[styles.tabText, activeTab === 'settings' && styles.activeTabText]}>
            Settings
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Notification Preference Card */}
        <View style={styles.preferenceCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="settings" size={24} color="#FF6B35" />
            <Text style={styles.cardTitle}>Notification Preference</Text>
          </View>

          {/* Delivery Methods */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery Methods</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="notifications-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Push Notifications</Text>
              </View>
              <Switch
                value={pushNotifications}
                onValueChange={setPushNotifications}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={pushNotifications ? '#FFF' : '#FFF'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="mail-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Email Notifications</Text>
              </View>
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={emailNotifications ? '#FFF' : '#FFF'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="chatbubble-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>SMS Notifications</Text>
              </View>
              <Switch
                value={smsNotifications}
                onValueChange={setSmsNotifications}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={smsNotifications ? '#FFF' : '#FFF'}
              />
            </View>
          </View>

          {/* Notification Types */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notification Types</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="document-text-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Lab Result Alerts</Text>
              </View>
              <Switch
                value={labResultAlerts}
                onValueChange={setLabResultAlerts}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={labResultAlerts ? '#FFF' : '#FFF'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="calendar-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Appointment Reminders</Text>
              </View>
              <Switch
                value={appointmentReminders}
                onValueChange={setAppointmentReminders}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={appointmentReminders ? '#FFF' : '#FFF'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="heart-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Medication Reminders</Text>
              </View>
              <Switch
                value={medicationReminders}
                onValueChange={setMedicationReminders}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={medicationReminders ? '#FFF' : '#FFF'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="bulb-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Health Tips</Text>
              </View>
              <Switch
                value={healthTips}
                onValueChange={setHealthTips}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={healthTips ? '#FFF' : '#FFF'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="warning-outline" size={24} color="#4A5568" />
                <Text style={styles.settingText}>Emergency Alerts</Text>
              </View>
              <Switch
                value={emergencyAlerts}
                onValueChange={setEmergencyAlerts}
                trackColor={{ false: '#E2E8F0', true: '#48BB78' }}
                thumbColor={emergencyAlerts ? '#FFF' : '#FFF'}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/patient-dash')}
        >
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
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  urgentButton: {
    backgroundColor: '#E53E3E',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  urgentText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  newButton: {
    backgroundColor: '#3182CE',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  newText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionBar: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  makeReadButton: {
    backgroundColor: '#C6F6D5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  makeReadText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 10,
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
    backgroundColor: '#E2E8F0',
  },
  tabText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#2D3748',
    fontWeight: '500',
  },
  activeTabText: {
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  preferenceCard: {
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
    marginBottom: 25,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginLeft: 15,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    color: '#2D3748',
    marginLeft: 15,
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
}); 