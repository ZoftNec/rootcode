import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function PatientChatMainScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.chatHeaderButton}>
          <Text style={styles.chatHeaderText}>Chat With Doctor</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Chat List */}
        <View style={styles.chatList}>
          {/* Chat Item 1 */}
          <TouchableOpacity 
            style={styles.chatItem}
            onPress={() => router.push('/chat-with-doctor')}
          >
            <View style={styles.avatar}>
              <Ionicons name="person" size={24} color="#000" />
            </View>
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>Name</Text>
              <Text style={styles.chatMessage}>message</Text>
            </View>
          </TouchableOpacity>

          {/* Chat Item 2 */}
          <TouchableOpacity 
            style={styles.chatItem}
            onPress={() => router.push('/chat-with-doctor')}
          >
            <View style={styles.avatar}>
              <Ionicons name="person" size={24} color="#000" />
            </View>
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>Name</Text>
              <Text style={styles.chatMessage}>message</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Floating Notification Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Ionicons name="notifications" size={24} color="#000" />
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/patient-dash')}
        >
          <Ionicons name="grid" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Ionicons name="clipboard" size={24} color="#000" />
          <View style={styles.activeIndicator} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/appointments')}
        >
          <Ionicons name="calendar" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/settings')}
        >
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
  chatHeaderButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    flex: 1,
    marginRight: 15,
  },
  chatHeaderText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  chatList: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  chatInfo: {
    flex: 1,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 5,
  },
  chatMessage: {
    fontSize: 14,
    color: '#718096',
  },
  floatingButton: {
    position: 'absolute',
    left: 20,
    top: '50%',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FF6B35',
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navItem: {
    padding: 10,
    alignItems: 'center',
  },
  activeNavItem: {
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -5,
    width: 20,
    height: 2,
    backgroundColor: '#000',
    borderRadius: 1,
  },
}); 