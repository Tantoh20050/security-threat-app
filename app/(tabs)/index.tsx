import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Alert,
  Linking,
} from 'react-native';
import { useAuth } from '../../context/authContext';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user, signOut } = useAuth();

  const handleMenuPress = () => {
    Alert.alert(
      'Menu',
      'Choose an option',
      [
        { 
          text: '👤 Profile', 
          onPress: () => router.push('/(tabs)/profile' as any) 
        },
        { 
          text: '⚙️ Settings', 
          onPress: () => showSettings() 
        },
        { 
          text: '❓ Help', 
          onPress: () => showHelp() 
        },
        { 
          text: '📞 Contact Us', 
          onPress: () => showContact() 
        },
        { 
          text: '📜 Terms & Conditions', 
          onPress: () => showTerms() 
        },
        { 
          text: '🚪 Sign Out', 
          onPress: () => signOut(), 
          style: 'destructive' 
        },
        { 
          text: 'Cancel', 
          style: 'cancel' 
        },
      ],
      { cancelable: true }
    );
  };

  const showSettings = () => {
    Alert.alert(
      'Settings',
      'App Settings\n\n• Notifications\n• Dark Mode\n• Language\n• Privacy',
      [{ text: 'OK' }]
    );
  };

  const showHelp = () => {
    Alert.alert(
      'Help & Support',
      'Frequently Asked Questions\n\n• How to report an incident?\n• How does SOS work?\n• Contact support\n• Privacy policy',
      [
        { text: 'Contact Support', onPress: () => Linking.openURL('mailto:support@securityapp.com') },
        { text: 'OK' },
      ]
    );
  };

  const showContact = () => {
    Alert.alert(
      'Contact Us',
      'Get in touch with us:\n\n📧 Email: support@securityapp.com\n📞 Phone: 1-800-SECURITY\n🌐 Website: www.securityapp.com',
      [
        { text: 'Call', onPress: () => Linking.openURL('tel:18007328748') },
        { text: 'Email', onPress: () => Linking.openURL('mailto:support@securityapp.com') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const showTerms = () => {
    Alert.alert(
      'Terms & Conditions',
      'By using this app, you agree to:\n\n• Protect your personal information\n• Report accurate incidents\n• Use SOS only for emergencies\n• Respect community guidelines\n\nFor full terms, visit our website.',
      [
        { text: 'Visit Website', onPress: () => Linking.openURL('https://www.securityapp.com/terms') },
        { text: 'OK' },
      ]
    );
  };

  const handleNotificationPress = () => {
    router.push('/(tabs)/alerts' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Single Header with Menu and Notification Icons */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleMenuPress} style={styles.headerIcon} activeOpacity={0.7}>
          <View style={styles.menuIconContainer}>
            <View style={styles.menuBar} />
            <View style={styles.menuBar} />
            <View style={styles.menuBar} />
          </View>
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Security Home</Text>
        
        <TouchableOpacity onPress={handleNotificationPress} style={styles.headerIcon} activeOpacity={0.7}>
          <View style={styles.notificationIconContainer}>
            <Text style={styles.notificationIcon}>🔔</Text>
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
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
            onPress={() => router.push('/(tabs)/alerts' as any)}
            activeOpacity={0.7}
          >
            <View style={[styles.statIconContainer, { backgroundColor: '#FFE5E5' }]}>
              <Text style={styles.statIcon}>⚠️</Text>
            </View>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Active Alerts</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.statCard} 
            onPress={() => router.push('/(tabs)/report' as any)}
            activeOpacity={0.7}
          >
            <View style={[styles.statIconContainer, { backgroundColor: '#E5F0FF' }]}>
              <Text style={styles.statIcon}>📝</Text>
            </View>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </TouchableOpacity>
          
          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#E5FFE5' }]}>
              <Text style={styles.statIcon}>🔒</Text>
            </View>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Safety Score</Text>
          </View>
        </View>

        {/* Recent Alerts Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Alerts</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/alerts' as any)}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {[1, 2, 3].map((item) => (
            <TouchableOpacity 
              key={item} 
              style={styles.alertCard}
              onPress={() => router.push('/(tabs)/alerts' as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.alertIcon, { backgroundColor: item === 1 ? '#FFE5E5' : item === 2 ? '#FFF0E5' : '#E5F0FF' }]}>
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

        {/* Quick Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/(tabs)/report' as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIconContainer, { backgroundColor: '#E5F0FF' }]}>
                <Text style={styles.actionIcon}>📸</Text>
              </View>
              <Text style={styles.actionText}>Report</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/(tabs)/map' as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIconContainer, { backgroundColor: '#E5FFE5' }]}>
                <Text style={styles.actionIcon}>🗺️</Text>
              </View>
              <Text style={styles.actionText}>Map</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/emergency' as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIconContainer, { backgroundColor: '#FFE5E5' }]}>
                <Text style={styles.actionIcon}>📞</Text>
              </View>
              <Text style={styles.actionText}>SOS</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/(tabs)/profile' as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIconContainer, { backgroundColor: '#F0E5FF' }]}>
                <Text style={styles.actionIcon}>👤</Text>
              </View>
              <Text style={styles.actionText}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Safety Tip Section */}
        <View style={styles.tipSection}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Safety Tip</Text>
            <Text style={styles.tipText}>
              Always be aware of your surroundings and report suspicious activities immediately.
            </Text>
          </View>
        </View>

        {/* Emergency Contacts Quick Access */}
        <View style={styles.emergencyQuickAccess}>
          <Text style={styles.emergencyTitle}>Emergency Contacts</Text>
          <View style={styles.emergencyContacts}>
            <TouchableOpacity 
              style={styles.emergencyContact}
              onPress={() => Linking.openURL('tel:911')}
            >
              <Text style={styles.emergencyContactIcon}>🚓</Text>
              <Text style={styles.emergencyContactName}>Police</Text>
              <Text style={styles.emergencyContactNumber}>911</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.emergencyContact}
              onPress={() => Linking.openURL('tel:911')}
            >
              <Text style={styles.emergencyContactIcon}>🚑</Text>
              <Text style={styles.emergencyContactName}>Ambulance</Text>
              <Text style={styles.emergencyContactNumber}>911</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.emergencyContact}
              onPress={() => Linking.openURL('tel:911')}
            >
              <Text style={styles.emergencyContactIcon}>🚒</Text>
              <Text style={styles.emergencyContactName}>Fire</Text>
              <Text style={styles.emergencyContactNumber}>911</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  headerIcon: {
    padding: 8,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  menuBar: {
    width: 20,
    height: 2,
    backgroundColor: '#333',
    borderRadius: 2,
    marginVertical: 2,
  },
  notificationIconContainer: {
    position: 'relative',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  welcomeSection: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
  userEmail: {
    fontSize: 14,
    color: '#999',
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
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIcon: {
    fontSize: 24,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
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
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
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
    color: '#333',
    marginBottom: 4,
  },
  alertDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  alertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertTime: {
    fontSize: 11,
    color: '#999',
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
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionButton: {
    width: (width - 48) / 4,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  actionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  actionIcon: {
    fontSize: 22,
  },
  actionText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
  tipSection: {
    flexDirection: 'row',
    backgroundColor: '#E8F0FE',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
    marginBottom: 20,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 18,
  },
  emergencyQuickAccess: {
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  emergencyContacts: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  emergencyContact: {
    alignItems: 'center',
    flex: 1,
  },
  emergencyContactIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  emergencyContactName: {
    fontSize: 12,
    color: '#666',
  },
  emergencyContactNumber: {
    fontSize: 11,
    color: '#007AFF',
    fontWeight: '600',
    marginTop: 2,
  },
});