import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState('all');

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
          onPress={() => setActiveTab('all')}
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
          onPress={() => router.push('/notification-settings')}
        >
          <Text style={[styles.tabText, activeTab === 'settings' && styles.activeTabText]}>
            Settings
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Notification Cards */}
        <View style={styles.notificationsList}>
          {/* Hydration Reminder Card */}
          <View style={styles.notificationCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardLeft}>
                <Ionicons name="heart-outline" size={24} color="#FF6B35" />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>Hydration Reminder</Text>
                  <Text style={styles.cardTime}>Just Now</Text>
                </View>
              </View>
              <View style={styles.cardRight}>
                <View style={styles.mediumTag}>
                  <Text style={styles.mediumText}>Medium</Text>
                </View>
                <TouchableOpacity style={styles.deleteButton}>
                  <Ionicons name="trash" size={20} color="#A0AEC0" />
                </TouchableOpacity>
              </View>
            </View>
            
            <Text style={styles.cardDescription}>
              You haven't logged water intake in 2 hours. Stay hydrated!
            </Text>
            
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.takeActionButton}>
                <Text style={styles.takeActionText}>Take Action</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.makeReadCardButton}>
                <Text style={styles.makeReadCardText}>Make Read</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Appointment Update Card */}
          <View style={styles.notificationCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardLeft}>
                <Ionicons name="calendar" size={24} color="#FF6B35" />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>Appointment Update</Text>
                  <Text style={styles.cardTime}>10m ago</Text>
                </View>
              </View>
              <View style={styles.cardRight}>
                <TouchableOpacity style={styles.deleteButton}>
                  <Ionicons name="trash" size={20} color="#A0AEC0" />
                </TouchableOpacity>
              </View>
            </View>
            
            <Text style={styles.cardDescription}>
              Your appointment time has been updated to 3:00 PM
            </Text>
            
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.takeActionButton}>
                <Text style={styles.takeActionText}>Take Action</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.makeReadCardButton}>
                <Text style={styles.makeReadCardText}>Make Read</Text>
              </TouchableOpacity>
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
  notificationsList: {
    paddingHorizontal: 20,
    gap: 15,
  },
  notificationCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardInfo: {
    marginLeft: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 2,
  },
  cardTime: {
    fontSize: 12,
    color: '#718096',
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mediumTag: {
    backgroundColor: '#3182CE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mediumText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  deleteButton: {
    padding: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
    marginBottom: 15,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
  },
  takeActionButton: {
    backgroundColor: '#48BB78',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    flex: 1,
  },
  takeActionText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  makeReadCardButton: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    flex: 1,
  },
  makeReadCardText: {
    color: '#4A5568',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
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