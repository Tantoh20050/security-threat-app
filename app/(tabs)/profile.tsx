import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  StatusBar,
  Linking,
  Share,
  Switch,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../context/authContext';
import { useTheme } from '../../context/themeContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);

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

  const handleAccountInformation = () => {
    Alert.alert(
      'Account Information',
      `Name: ${user?.name || 'N/A'}\nEmail: ${user?.email || 'N/A'}\nMember since: ${new Date().toLocaleDateString()}`,
      [
        { text: 'Edit Profile', onPress: () => handleEditProfile() },
        { text: 'Close', style: 'cancel' },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert(
      'Edit Profile',
      'This feature will allow you to update your profile information.',
      [
        { 
          text: 'Change Name', 
          onPress: () => {
            // For React Native, we need a custom input solution
            // For now, show a message
            Alert.alert('Info', 'Name change feature coming soon!');
          }
        },
        { 
          text: 'Change Email', 
          onPress: () => {
            Alert.alert('Info', 'Email change feature coming soon!');
          }
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handlePrivacySettings = () => {
    Alert.alert(
      'Privacy Settings',
      'Manage your privacy preferences',
      [
        { 
          text: 'Data Sharing', 
          onPress: () => Alert.alert(
            'Data Sharing',
            'Choose what data to share',
            [
              { text: 'Share anonymously', onPress: () => console.log('Anonymous') },
              { text: 'Share with name', onPress: () => console.log('Named') },
              { text: 'Do not share', onPress: () => console.log('No share') },
              { text: 'Cancel', style: 'cancel' },
            ]
          )
        },
        { 
          text: 'Location History', 
          onPress: () => Alert.alert(
            'Location History',
            'Clear your location history?',
            [
              { text: 'Clear History', onPress: () => Alert.alert('Success', 'Location history cleared') },
              { text: 'Cancel', style: 'cancel' },
            ]
          )
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleNotifications = () => {
    Alert.alert(
      'Notification Settings',
      'Customize your notifications',
      [
        { 
          text: 'Emergency Alerts', 
          onPress: () => {
            setNotifications(!notifications);
            Alert.alert('Emergency Alerts', notifications ? 'Disabled' : 'Enabled');
          }
        },
        { 
          text: 'Safety Tips', 
          onPress: () => Alert.alert('Safety Tips', 'Daily safety tips enabled') 
        },
        { 
          text: 'Community Updates', 
          onPress: () => Alert.alert('Community Updates', 'Weekly community reports') 
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleHelpSupport = () => {
    Alert.alert(
      'Help & Support',
      'How can we help you?',
      [
        { 
          text: 'FAQ', 
          onPress: () => Alert.alert(
            'Frequently Asked Questions',
            'Q: How do I report a threat?\nA: Go to Report tab\n\nQ: How does SOS work?\nA: Press SOS button in emergency\n\nQ: How are alerts generated?\nA: Based on nearby threats'
          )
        },
        { 
          text: 'Contact Support', 
          onPress: () => Linking.openURL('mailto:support@securityapp.com') 
        },
        { 
          text: 'Report a Bug', 
          onPress: () => Linking.openURL('mailto:bugs@securityapp.com') 
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleTermsConditions = () => {
    Alert.alert(
      'Terms & Conditions',
      'Please read our terms carefully',
      [
        { 
          text: 'View Online', 
          onPress: () => Linking.openURL('https://www.securityapp.com/terms') 
        },
        { 
          text: 'Privacy Policy', 
          onPress: () => Linking.openURL('https://www.securityapp.com/privacy') 
        },
        { text: 'Accept', onPress: () => Alert.alert('Thank you', 'You have accepted the terms') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleContactUs = () => {
    Alert.alert(
      'Contact Us',
      'Get in touch with us',
      [
        { 
          text: '📧 Email', 
          onPress: () => Linking.openURL('mailto:contact@securityapp.com') 
        },
        { 
          text: '📞 Phone', 
          onPress: () => Linking.openURL('tel:+1234567890') 
        },
        { 
          text: '🌐 Website', 
          onPress: () => Linking.openURL('https://www.securityapp.com') 
        },
        { 
          text: '🐦 Twitter', 
          onPress: () => Linking.openURL('https://twitter.com/securityapp') 
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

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

  const handleRateApp = () => {
    const storeUrl = Platform.OS === 'ios' 
      ? 'https://apps.apple.com/app/id123456789'
      : 'https://play.google.com/store/apps/details?id=com.securityapp';
    
    Alert.alert(
      'Rate Our App',
      'Enjoying the app? Please rate us!',
      [
        { text: '⭐ 5 Stars', onPress: () => Linking.openURL(storeUrl) },
        { text: '⭐ 4 Stars', onPress: () => Linking.openURL(storeUrl) },
        { text: '⭐ 3 Stars', onPress: () => Linking.openURL(storeUrl) },
        { text: 'Write a Review', onPress: () => Linking.openURL(storeUrl) },
        { text: 'Later', style: 'cancel' },
      ]
    );
  };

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
              'Please contact support to delete your account.\n\nEmail: support@securityapp.com',
              [
                { 
                  text: 'Contact Support', 
                  onPress: () => Linking.openURL('mailto:support@securityapp.com?subject=Account%20Deletion') 
                },
                { text: 'OK' },
              ]
            );
          },
        },
      ]
    );
  };

  const menuItems = [
    { 
      icon: '👤', 
      title: 'Account Information', 
      onPress: handleAccountInformation,
      hasArrow: true,
    },
    { 
      icon: '🔒', 
      title: 'Privacy Settings', 
      onPress: handlePrivacySettings,
      hasArrow: true,
    },
    { 
      icon: '🔔', 
      title: 'Notifications', 
      onPress: handleNotifications,
      hasArrow: true,
    },
    { 
      icon: '🌙', 
      title: 'Dark Mode', 
      onPress: toggleTheme,
      hasSwitch: true,
      value: isDarkMode,
    },
    { 
      icon: '📍', 
      title: 'Location Sharing', 
      onPress: () => setLocationSharing(!locationSharing),
      hasSwitch: true,
      value: locationSharing,
    },
    { 
      icon: '❓', 
      title: 'Help & Support', 
      onPress: handleHelpSupport,
      hasArrow: true,
    },
    { 
      icon: '📜', 
      title: 'Terms & Conditions', 
      onPress: handleTermsConditions,
      hasArrow: true,
    },
    { 
      icon: '📞', 
      title: 'Contact Us', 
      onPress: handleContactUs,
      hasArrow: true,
    },
    { 
      icon: '📤', 
      title: 'Share App', 
      onPress: handleShareApp,
      hasArrow: true,
    },
    { 
      icon: '⭐', 
      title: 'Rate App', 
      onPress: handleRateApp,
      hasArrow: true,
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      backgroundColor: colors.card,
      alignItems: 'center',
      paddingVertical: 30,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    avatarContainer: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    avatarText: {
      fontSize: 40,
      color: '#fff',
      fontWeight: 'bold',
    },
    userName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 4,
    },
    userEmail: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    statsContainer: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      paddingVertical: 20,
      marginTop: 1,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statValue: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.primary,
    },
    statLabel: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 4,
    },
    statDivider: {
      width: 1,
      backgroundColor: colors.border,
    },
    menuSection: {
      backgroundColor: colors.card,
      marginTop: 20,
      paddingHorizontal: 16,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    menuIcon: {
      fontSize: 20,
      width: 40,
      color: colors.textSecondary,
    },
    menuTitle: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
    },
    menuArrow: {
      fontSize: 20,
      color: colors.textLight,
      marginRight: 8,
    },
    signOutButton: {
      marginTop: 30,
      marginHorizontal: 16,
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
      marginTop: 20,
      marginBottom: 30,
    },
    dangerZone: {
      marginTop: 20,
      marginHorizontal: 16,
    },
    deleteButton: {
      backgroundColor: 'transparent',
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.danger,
    },
    deleteText: {
      color: colors.danger,
      fontSize: 14,
      fontWeight: '600',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={colors.background} 
      />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'email@example.com'}</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={styles.statItem}
            onPress={() => router.push('/(tabs)/report' as any)}
          >
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <TouchableOpacity 
            style={styles.statItem}
            onPress={() => router.push('/(tabs)/alerts' as any)}
          >
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Alerts</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>85%</Text>
            <Text style={styles.statLabel}>Safety</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuTitle}>{item.title}</Text>
              {item.hasSwitch ? (
                <Switch
                  value={item.value}
                  onValueChange={item.onPress}
                  trackColor={{ false: '#767577', true: colors.primary }}
                  thumbColor={Platform.OS === 'ios' ? '#fff' : item.value ? '#fff' : '#f4f3f4'}
                  ios_backgroundColor="#767577"
                />
              ) : item.hasArrow && (
                <Text style={styles.menuArrow}>›</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerZone}>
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