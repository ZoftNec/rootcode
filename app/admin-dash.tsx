import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRequireAuth } from '../hooks/useRequireAuth';

export default function AdminDashboardScreen() {
  useRequireAuth(['admin']);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D3748" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => router.push('/settings')}
        >
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={styles.welcomeText}>Admin Dashboard</Text>
          <Text style={styles.subtitleText}>Hospital Management System</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.notificationButton}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons name="notifications" size={24} color="#FFF" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="people" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>156</Text>
          <Text style={styles.statLabel}>Total Patients</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="medical" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Doctors</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="fitness" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>18</Text>
          <Text style={styles.statLabel}>Nurses</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="calendar" size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>89</Text>
          <Text style={styles.statLabel}>Today's Appointments</Text>
        </View>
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
          style={[styles.tab, activeTab === 'staff' && styles.activeTab]}
          onPress={() => setActiveTab('staff')}
        >
          <Text style={[styles.tabText, activeTab === 'staff' && styles.activeTabText]}>
            Staff
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'reports' && styles.activeTab]}
          onPress={() => setActiveTab('reports')}
        >
          <Text style={[styles.tabText, activeTab === 'reports' && styles.activeTabText]}>
            Reports
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && (
          <View style={styles.overviewSection}>
            {/* Department Status */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Department Status</Text>
                <TouchableOpacity style={styles.viewAllButton}>
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.departmentList}>
                <View style={styles.departmentItem}>
                  <View style={styles.departmentInfo}>
                    <Text style={styles.departmentName}>Cardiology</Text>
                    <Text style={styles.departmentStats}>5 Doctors | 12 Patients</Text>
                  </View>
                  <View style={styles.departmentStatus}>
                    <Text style={styles.statusText}>Active</Text>
                  </View>
                </View>
                
                <View style={styles.departmentItem}>
                  <View style={styles.departmentInfo}>
                    <Text style={styles.departmentName}>Emergency</Text>
                    <Text style={styles.departmentStats}>8 Doctors | 25 Patients</Text>
                  </View>
                  <View style={styles.departmentStatus}>
                    <Text style={styles.statusText}>Busy</Text>
                  </View>
                </View>
                
                <View style={styles.departmentItem}>
                  <View style={styles.departmentInfo}>
                    <Text style={styles.departmentName}>Pediatrics</Text>
                    <Text style={styles.departmentStats}>3 Doctors | 8 Patients</Text>
                  </View>
                  <View style={styles.departmentStatus}>
                    <Text style={styles.statusText}>Active</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Recent Activities */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Activities</Text>
                <TouchableOpacity style={styles.viewAllButton}>
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.activityList}>
                <View style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <Ionicons name="person-add" size={16} color="#FFF" />
                  </View>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityText}>New patient registered</Text>
                    <Text style={styles.activityTime}>2 minutes ago</Text>
                  </View>
                </View>
                
                <View style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <Ionicons name="medical" size={16} color="#FFF" />
                  </View>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityText}>Appointment completed</Text>
                    <Text style={styles.activityTime}>15 minutes ago</Text>
                  </View>
                </View>
                
                <View style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <Ionicons name="alert-circle" size={16} color="#FFF" />
                  </View>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityText}>Emergency case admitted</Text>
                    <Text style={styles.activityTime}>1 hour ago</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'staff' && (
          <View style={styles.staffSection}>
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Staff Management</Text>
                <TouchableOpacity style={styles.addButton}>
                  <Ionicons name="add" size={20} color="#FFF" />
                  <Text style={styles.addButtonText}>Add Staff</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.staffList}>
                <View style={styles.staffCard}>
                  <View style={styles.staffHeader}>
                    <View style={styles.avatarPlaceholder}>
                      <Ionicons name="person" size={20} color="#FFF" />
                    </View>
                    <View style={styles.staffInfo}>
                      <Text style={styles.staffName}>Dr. Sarah Johnson</Text>
                      <Text style={styles.staffRole}>Cardiologist</Text>
                    </View>
                    <View style={styles.staffStatus}>
                      <Text style={styles.statusText}>Online</Text>
                    </View>
                  </View>
                  
                  <View style={styles.staffActions}>
                    <TouchableOpacity style={styles.staffActionButton}>
                      <Ionicons name="eye" size={16} color="#FF6B35" />
                      <Text style={styles.staffActionText}>View Profile</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.staffActionButton}>
                      <Ionicons name="chatbubble" size={16} color="#FF6B35" />
                      <Text style={styles.staffActionText}>Message</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.staffCard}>
                  <View style={styles.staffHeader}>
                    <View style={styles.avatarPlaceholder}>
                      <Ionicons name="person" size={20} color="#FFF" />
                    </View>
                    <View style={styles.staffInfo}>
                      <Text style={styles.staffName}>Nurse Maria Garcia</Text>
                      <Text style={styles.staffRole}>Emergency Nurse</Text>
                    </View>
                    <View style={styles.staffStatus}>
                      <Text style={styles.statusText}>On Duty</Text>
                    </View>
                  </View>
                  
                  <View style={styles.staffActions}>
                    <TouchableOpacity style={styles.staffActionButton}>
                      <Ionicons name="eye" size={16} color="#FF6B35" />
                      <Text style={styles.staffActionText}>View Profile</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.staffActionButton}>
                      <Ionicons name="chatbubble" size={16} color="#FF6B35" />
                      <Text style={styles.staffActionText}>Message</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'reports' && (
          <View style={styles.reportsSection}>
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>System Reports</Text>
                <TouchableOpacity style={styles.generateButton}>
                  <Ionicons name="download" size={16} color="#FFF" />
                  <Text style={styles.generateButtonText}>Generate Report</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.reportList}>
                <View style={styles.reportCard}>
                  <View style={styles.reportInfo}>
                    <Ionicons name="document-text" size={24} color="#FF6B35" />
                    <View style={styles.reportDetails}>
                      <Text style={styles.reportName}>Monthly Patient Report</Text>
                      <Text style={styles.reportDate}>Generated: Dec 1, 2024</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.downloadButton}>
                    <Ionicons name="download" size={20} color="#FF6B35" />
                  </TouchableOpacity>
                </View>

                <View style={styles.reportCard}>
                  <View style={styles.reportInfo}>
                    <Ionicons name="analytics" size={24} color="#FF6B35" />
                    <View style={styles.reportDetails}>
                      <Text style={styles.reportName}>Revenue Analysis</Text>
                      <Text style={styles.reportDate}>Generated: Nov 30, 2024</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.downloadButton}>
                    <Ionicons name="download" size={20} color="#FF6B35" />
                  </TouchableOpacity>
                </View>

                <View style={styles.reportCard}>
                  <View style={styles.reportInfo}>
                    <Ionicons name="people" size={24} color="#FF6B35" />
                    <View style={styles.reportDetails}>
                      <Text style={styles.reportName}>Staff Performance</Text>
                      <Text style={styles.reportDate}>Generated: Nov 29, 2024</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.downloadButton}>
                    <Ionicons name="download" size={20} color="#FF6B35" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="add-circle" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Add Staff</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="settings" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="analytics" size={24} color="#FFF" />
          <Text style={styles.quickActionText}>Analytics</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2D3748',
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    alignItems: 'center',
  },
  welcomeText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitleText: {
    color: '#A0AEC0',
    fontSize: 14,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B35',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 10,
  },
  statCard: {
    width: '47%',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
    marginTop: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginHorizontal: 3,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  tabText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#718096',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  overviewSection: {
    paddingHorizontal: 20,
  },
  staffSection: {
    paddingHorizontal: 20,
  },
  reportsSection: {
    paddingHorizontal: 20,
  },
  sectionCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  viewAllButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  viewAllText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    gap: 5,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    gap: 5,
  },
  generateButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  departmentList: {
    gap: 10,
  },
  departmentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  departmentInfo: {
    flex: 1,
  },
  departmentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  departmentStats: {
    fontSize: 14,
    color: '#718096',
  },
  departmentStatus: {
    backgroundColor: '#C6F6D5',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 12,
    color: '#22543D',
    fontWeight: '600',
  },
  activityList: {
    gap: 10,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activityInfo: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#2D3748',
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 12,
    color: '#718096',
  },
  staffList: {
    gap: 15,
  },
  staffCard: {
    backgroundColor: '#F7FAFC',
    borderRadius: 8,
    padding: 15,
  },
  staffHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  staffInfo: {
    flex: 1,
  },
  staffName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  staffRole: {
    fontSize: 14,
    color: '#718096',
  },
  staffStatus: {
    backgroundColor: '#C6F6D5',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  staffActions: {
    flexDirection: 'row',
    gap: 10,
  },
  staffActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 5,
  },
  staffActionText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  reportList: {
    gap: 15,
  },
  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  reportInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportDetails: {
    marginLeft: 10,
  },
  reportName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  reportDate: {
    fontSize: 14,
    color: '#718096',
  },
  downloadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    backgroundColor: '#2D3748',
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  quickActionButton: {
    alignItems: 'center',
    padding: 10,
  },
  quickActionText: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 5,
    fontWeight: '500',
  },
});
