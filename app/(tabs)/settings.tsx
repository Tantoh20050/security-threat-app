import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Switch,
  Alert,
  Linking,
  Platform,
  Share,
} from 'react-native';
import { useAuth } from '../../context/authContext';
import { useTheme } from '../../context/themeContext';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const { theme, isDarkMode, setTheme, toggleTheme, colors } = useTheme();
  
  // State for various settings
  const [notifications, setNotifications] = useState(true);
  const [locationServices, setLocationServices] = useState(true);
  const [biometricLock, setBiometricLock] = useState(false);
  const [autoReport, setAutoReport] = useState(false);
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);

  // Handle sign out
  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out. Please try again.');
            }
          },
        },
      ]
    );
  };

  // Clear cache
  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all cached data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            // Simulate cache clearing
            setTimeout(() => {
              Alert.alert('Success', 'Cache cleared successfully');
            }, 500);
          },
        },
      ]
    );
  };

  // Change password
  const handleChangePassword = () => {
    Alert.alert(
      'Change Password',
      'A password reset link will be sent to your email.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: () => {
            Alert.alert(
              'Email Sent', 
              `Password reset link has been sent to ${user?.email || 'your email'}`
            );
          },
        },
      ]
    );
  };

  // Emergency contacts
  const handleEmergencyContacts = () => {
    router.push('/emergency/contacts' as any);
  };

  // Contact support
  const handleContactSupport = () => {
    Linking.openURL('mailto:support@securityapp.com?subject=Support%20Request');
  };

  // Privacy policy
  const handlePrivacyPolicy = () => {
    Linking.openURL('https://www.securityapp.com/privacy');
  };

  // Terms of service
  const handleTermsOfService = () => {
    Linking.openURL('https://www.securityapp.com/terms');
  };

  // Theme selection
  const handleThemeSelection = () => {
    Alert.alert(
      'Select Theme',
      'Choose your preferred theme',
      [
        { 
          text: '☀️ Light', 
          onPress: () => setTheme('light'),
        },
        { 
          text: '🌙 Dark', 
          onPress: () => setTheme('dark'),
        },
        { 
          text: '⚙️ System Default', 
          onPress: () => setTheme('system'),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  // Language selection
  const handleLanguage = () => {
    Alert.alert(
      'Select Language',
      'Choose your preferred language',
      [
        { text: 'English', onPress: () => console.log('English selected') },
        { text: 'Spanish', onPress: () => console.log('Spanish selected') },
        { text: 'French', onPress: () => console.log('French selected') },
        { text: 'German', onPress: () => console.log('German selected') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  // About
  const handleAbout = () => {
    Alert.alert(
      'About Security App',
      'Version 1.0.0 (Build 123)\n\n' +
      'A comprehensive security and safety application designed to help you stay safe and informed about potential threats in your area.\n\n' +
      'Features:\n' +
      '• Real-time security alerts\n' +
      '• Emergency SOS button\n' +
      '• Threat reporting\n' +
      '• Interactive safety map\n' +
      '• Emergency contacts\n\n' +
      '© 2024 Security App. All rights reserved.',
      [{ text: 'OK' }]
    );
  };

  // Share app
  const handleShareApp = async () => {
    try {
      await Share.share({
        message: 'Check out this Security App - Stay safe and informed about potential threats in your area! Download now: https://www.securityapp.com/download',
        title: 'Share Security App',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share app');
    }
  };

  // Rate app
  const handleRateApp = () => {
    const storeUrl = Platform.OS === 'ios' 
      ? 'https://apps.apple.com/app/id123456789'
      : 'https://play.google.com/store/apps/details?id=com.securityapp';
    
    Linking.openURL(storeUrl);
  };

  // Delete account
  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action is permanent and cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Account',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Account Deletion',
              'Your account has been scheduled for deletion. You will receive a confirmation email shortly.'
            );
          },
        },
      ]
    );
  };

  // Export data
  const handleExportData = () => {
    Alert.alert(
      'Export Data',
      'Your data export has been initiated. You will receive an email with your data shortly.',
      [{ text: 'OK' }]
    );
  };

  // Notification settings
  const handleNotificationSettings = () => {
    Alert.alert(
      'Notification Preferences',
      'Customize your notification settings',
      [
        { text: 'Emergency Alerts', onPress: () => setEmergencyAlerts(!emergencyAlerts) },
        { text: 'Safety Tips', onPress: () => console.log('Safety tips') },
        { text: 'Weekly Reports', onPress: () => console.log('Weekly reports') },
        { text: 'Done', style: 'cancel' },
      ]
    );
  };

  // Get theme display name
  const getThemeName = () => {
    switch (theme) {
      case 'light': return 'Light';
      case 'dark': return 'Dark';
      case 'system': return 'System Default';
      default: return 'System Default';
    }
  };

  // Create dynamic styles based on theme
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: colors.card,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    backButton: {
      padding: 8,
      minWidth: 44,
      minHeight: 44,
      justifyContent: 'center',
      alignItems: 'center',
    },
    backButtonText: {
      fontSize: 16,
      color: colors.primary,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    headerPlaceholder: {
      width: 44,
    },
    profileSection: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      padding: 20,
      marginBottom: 12,
    },
    avatarContainer: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    avatarText: {
      fontSize: 24,
      color: '#fff',
      fontWeight: 'bold',
    },
    profileInfo: {
      flex: 1,
    },
    profileName: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 4,
    },
    profileEmail: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    editProfileButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      backgroundColor: colors.background,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
    },
    editProfileText: {
      fontSize: 14,
      color: colors.primary,
      fontWeight: '500',
    },
    section: {
      backgroundColor: colors.card,
      marginBottom: 12,
      paddingVertical: 8,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textSecondary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    sectionAction: {
      fontSize: 12,
      color: colors.primary,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    menuIcon: {
      fontSize: 20,
      width: 36,
      color: colors.textSecondary,
    },
    menuTitle: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
    },
    menuValue: {
      fontSize: 14,
      color: colors.textLight,
      marginRight: 8,
    },
    menuArrow: {
      fontSize: 18,
      color: colors.textLight,
    },
    switchItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    switchIcon: {
      fontSize: 20,
      width: 36,
      color: colors.textSecondary,
    },
    switchTitle: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
    },
    signOutButton: {
      marginTop: 20,
      marginHorizontal: 16,
      marginBottom: 12,
      backgroundColor: colors.danger,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
    },
    signOutText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    versionText: {
      textAlign: 'center',
      color: colors.textLight,
      fontSize: 12,
      marginBottom: 20,
    },
    dangerZone: {
      marginTop: 20,
      marginBottom: 10,
    },
    dangerTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.danger,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    deleteButton: {
      marginHorizontal: 16,
      backgroundColor: 'transparent',
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.danger,
      marginBottom: 20,
    },
    deleteText: {
      color: colors.danger,
      fontSize: 16,
      fontWeight: '600',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={colors.card} 
      />
      
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || 'User Name'}</Text>
            <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
          </View>
          <TouchableOpacity 
            style={styles.editProfileButton}
            onPress={() => Alert.alert('Edit Profile', 'Edit profile functionality coming soon!')}
          >
            <Text style={styles.editProfileText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Account Settings</Text>
          </View>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleChangePassword}>
            <Text style={styles.menuIcon}>🔒</Text>
            <Text style={styles.menuTitle}>Change Password</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleEmergencyContacts}>
            <Text style={styles.menuIcon}>📞</Text>
            <Text style={styles.menuTitle}>Emergency Contacts</Text>
            <Text style={styles.menuValue}>5 saved</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleExportData}>
            <Text style={styles.menuIcon}>📊</Text>
            <Text style={styles.menuTitle}>Export My Data</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Appearance</Text>
          </View>
          
          <TouchableOpacity style={styles.switchItem} onPress={toggleTheme}>
            <Text style={styles.switchIcon}>🌙</Text>
            <Text style={styles.switchTitle}>Dark Mode</Text>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : isDarkMode ? '#fff' : '#f4f3f4'}
              ios_backgroundColor="#767577"
            />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleThemeSelection}>
            <Text style={styles.menuIcon}>🎨</Text>
            <Text style={styles.menuTitle}>Theme</Text>
            <Text style={styles.menuValue}>{getThemeName()}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Notifications</Text>
            <TouchableOpacity onPress={handleNotificationSettings}>
              <Text style={styles.sectionAction}>Configure</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.switchItem}>
            <Text style={styles.switchIcon}>🔔</Text>
            <Text style={styles.switchTitle}>Push Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : notifications ? '#fff' : '#f4f3f4'}
            />
          </View>
          
          <View style={styles.switchItem}>
            <Text style={styles.switchIcon}>🚨</Text>
            <Text style={styles.switchTitle}>Emergency Alerts</Text>
            <Switch
              value={emergencyAlerts}
              onValueChange={setEmergencyAlerts}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : emergencyAlerts ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Privacy & Security */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Privacy & Security</Text>
          </View>
          
          <View style={styles.switchItem}>
            <Text style={styles.switchIcon}>📍</Text>
            <Text style={styles.switchTitle}>Location Services</Text>
            <Switch
              value={locationServices}
              onValueChange={setLocationServices}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : locationServices ? '#fff' : '#f4f3f4'}
            />
          </View>
          
          <View style={styles.switchItem}>
            <Text style={styles.switchIcon}>🔐</Text>
            <Text style={styles.switchTitle}>Biometric Lock</Text>
            <Switch
              value={biometricLock}
              onValueChange={setBiometricLock}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : biometricLock ? '#fff' : '#f4f3f4'}
            />
          </View>
          
          <View style={styles.switchItem}>
            <Text style={styles.switchIcon}>📝</Text>
            <Text style={styles.switchTitle}>Auto Report</Text>
            <Switch
              value={autoReport}
              onValueChange={setAutoReport}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : autoReport ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Language & Region */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Language & Region</Text>
          </View>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleLanguage}>
            <Text style={styles.menuIcon}>🌐</Text>
            <Text style={styles.menuTitle}>Language</Text>
            <Text style={styles.menuValue}>English</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Data & Storage */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Data & Storage</Text>
          </View>
          
          <View style={styles.switchItem}>
            <Text style={styles.switchIcon}>📶</Text>
            <Text style={styles.switchTitle}>Data Saver Mode</Text>
            <Switch
              value={dataSaver}
              onValueChange={setDataSaver}
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : dataSaver ? '#fff' : '#f4f3f4'}
            />
          </View>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleClearCache}>
            <Text style={styles.menuIcon}>🗑️</Text>
            <Text style={styles.menuTitle}>Clear Cache</Text>
            <Text style={styles.menuValue}>12.5 MB</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Support & About */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Support & About</Text>
          </View>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleContactSupport}>
            <Text style={styles.menuIcon}>📧</Text>
            <Text style={styles.menuTitle}>Contact Support</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handlePrivacyPolicy}>
            <Text style={styles.menuIcon}>📜</Text>
            <Text style={styles.menuTitle}>Privacy Policy</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleTermsOfService}>
            <Text style={styles.menuIcon}>⚖️</Text>
            <Text style={styles.menuTitle}>Terms of Service</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleRateApp}>
            <Text style={styles.menuIcon}>⭐</Text>
            <Text style={styles.menuTitle}>Rate this App</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleShareApp}>
            <Text style={styles.menuIcon}>📤</Text>
            <Text style={styles.menuTitle}>Share App</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleAbout}>
            <Text style={styles.menuIcon}>ℹ️</Text>
            <Text style={styles.menuTitle}>About</Text>
            <Text style={styles.menuValue}>v1.0.0</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerZone}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAccount}>
            <Text style={styles.deleteText}>Delete Account</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0 (Build 123)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}