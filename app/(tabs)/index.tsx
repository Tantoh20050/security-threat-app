import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Linking,
} from 'react-native';
import { useAuth } from '../../context/authContext';
import { useTheme } from '../../context/themeContext';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { user } = useAuth();
  const { colors, isDarkMode } = useTheme();

  // Mock emergency contacts data
  const emergencyContacts = [
    { id: 1, name: 'Police', number: '911', icon: '👮', color: '#FF3B30' },
    { id: 2, name: 'Ambulance', number: '911', icon: '🚑', color: '#FF9500' },
    { id: 3, name: 'Fire', number: '911', icon: '🚒', color: '#FFCC00' },
    { id: 4, name: 'Campus Security', number: '+1 234 567 890', icon: '🛡️', color: '#4CAF50' },
    { id: 5, name: 'Emergency Contact', number: '+1 234 567 891', icon: '👤', color: '#007AFF' },
  ];

  const handleEmergencyCall = (name: string, number: string) => {
    Alert.alert(
      'Emergency Call',
      `Call ${name} at ${number}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => Linking.openURL(`tel:${number}`),
          style: 'destructive',
        },
      ]
    );
  };

  const handleAddEmergencyContact = () => {
    router.push('/emergency/contacts' as any);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      backgroundColor: colors.card,
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
    },
    headerSubtitle: {
      fontSize: 14,
      color: colors.textSecondary,
      marginTop: 2,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 20,
    },
    welcomeSection: {
      padding: 20,
      backgroundColor: colors.card,
      marginBottom: 12,
    },
    welcomeText: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    userName: {
      fontSize: 28,
      fontWeight: 'bold',
      color: colors.text,
      marginTop: 2,
    },
    userEmail: {
      fontSize: 14,
      color: colors.textLight,
      marginTop: 4,
    },
    statsContainer: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      gap: 12,
      marginBottom: 20,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 16,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    statNumber: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    // Emergency Contacts Section
    emergencySection: {
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    emergencyHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    emergencyTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    emergencyTitleIcon: {
      fontSize: 20,
      marginRight: 8,
    },
    addButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    addButtonText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
    },
    contactsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    contactCard: {
      width: '48%',
      backgroundColor: colors.card,
      padding: 12,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
      borderWidth: 1,
      borderColor: colors.border,
    },
    contactIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    contactInfo: {
      flex: 1,
    },
    contactName: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 2,
    },
    contactNumber: {
      fontSize: 11,
      color: colors.textLight,
    },
    section: {
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    seeAllText: {
      fontSize: 14,
      color: colors.primary,
      fontWeight: '500',
    },
    alertCard: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 16,
      marginBottom: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    alertIcon: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: isDarkMode ? '#2C2C2C' : '#FFE5E5',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    alertIconText: {
      fontSize: 24,
    },
    alertContent: {
      flex: 1,
    },
    alertTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 4,
    },
    alertDescription: {
      fontSize: 13,
      color: colors.textSecondary,
      marginBottom: 6,
    },
    alertFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    alertTime: {
      fontSize: 11,
      color: colors.textLight,
    },
    severityBadge: {
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 12,
    },
    severityText: {
      fontSize: 10,
      color: '#fff',
      fontWeight: '600',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={colors.card} 
      />
      
      {/* Static Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Security Home</Text>
        <Text style={styles.headerSubtitle}>Stay safe, stay informed</Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={styles.statCard} 
            onPress={() => router.push('/(tabs)/alerts')}
            activeOpacity={0.7}
          >
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Active Alerts</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.statCard} 
            onPress={() => router.push('/(tabs)/report')}
            activeOpacity={0.7}
          >
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </TouchableOpacity>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Safety Score</Text>
          </View>
        </View>

        {/* Emergency Contacts Section */}
        <View style={styles.emergencySection}>
          <View style={styles.emergencyHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.emergencyTitleIcon}>🚨</Text>
              <Text style={styles.emergencyTitle}>Emergency Contacts</Text>
            </View>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddEmergencyContact}
              activeOpacity={0.7}
            >
              <Text style={styles.addButtonText}>+ Add</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contactsGrid}>
            {emergencyContacts.map((contact) => (
              <TouchableOpacity
                key={contact.id}
                style={styles.contactCard}
                onPress={() => handleEmergencyCall(contact.name, contact.number)}
                activeOpacity={0.7}
              >
                <View style={[styles.contactIconContainer, { backgroundColor: contact.color + '20' }]}>
                  <Text style={{ fontSize: 20 }}>{contact.icon}</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactNumber}>{contact.number}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Alerts Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Alerts</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/alerts')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {[1, 2, 3].map((item) => (
            <TouchableOpacity 
              key={item} 
              style={styles.alertCard}
              onPress={() => router.push('/(tabs)/alerts')}
              activeOpacity={0.7}
            >
              <View style={styles.alertIcon}>
                <Text style={styles.alertIconText}>⚠️</Text>
              </View>
              <View style={styles.alertContent}>
                <Text style={styles.alertTitle}>Security Alert #{item}</Text>
                <Text style={styles.alertDescription}>Suspicious activity detected in your area</Text>
                <View style={styles.alertFooter}>
                  <Text style={styles.alertTime}>2 hours ago</Text>
                  <View style={[styles.severityBadge, { 
                    backgroundColor: item === 1 ? '#FF3B30' : item === 2 ? '#FF9500' : '#FFCC00' 
                  }]}>
                    <Text style={styles.severityText}>
                      {item === 1 ? 'High' : item === 2 ? 'Medium' : 'Low'}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Tips Section */}
        <View style={[styles.section, { marginBottom: 30 }]}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={[styles.alertCard, { backgroundColor: colors.primary + '10' }]}>
            <View style={[styles.alertIcon, { backgroundColor: colors.primary + '20' }]}>
              <Text style={styles.alertIconText}>💡</Text>
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Stay Aware</Text>
              <Text style={styles.alertDescription}>
                Always be aware of your surroundings and report suspicious activities immediately.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}