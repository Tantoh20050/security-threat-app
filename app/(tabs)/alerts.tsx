import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';

export default function AlertsScreen() {
  const alerts = [
    { id: 1, type: 'High', message: 'Suspicious activity detected', time: '5 min ago', severity: 'high' },
    { id: 2, type: 'Medium', message: 'Unusual login attempt', time: '1 hour ago', severity: 'medium' },
    { id: 3, type: 'Low', message: 'New device connected', time: '3 hours ago', severity: 'low' },
    { id: 4, type: 'High', message: 'Security breach attempt', time: '5 hours ago', severity: 'high' },
    { id: 5, type: 'Medium', message: 'Password change required', time: '1 day ago', severity: 'medium' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#FF3B30';
      case 'medium': return '#FF9500';
      case 'low': return '#FFCC00';
      default: return '#8E8E93';
    }
  };

  const handleAlertPress = (alert: any) => {
    Alert.alert(
      alert.type + ' Priority Alert',
      alert.message + '\n\nTime: ' + alert.time,
      [{ text: 'OK' }]
    );
  };

  const handleMarkAllRead = () => {
    Alert.alert('Mark All Read', 'All alerts marked as read', [{ text: 'OK' }]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Security Alerts</Text>
        <TouchableOpacity onPress={handleMarkAllRead}>
          <Text style={styles.markAllRead}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {alerts.map((alert) => (
          <TouchableOpacity 
            key={alert.id} 
            style={styles.alertCard}
            onPress={() => handleAlertPress(alert)}
            activeOpacity={0.7}
          >
            <View style={[styles.severityIndicator, { backgroundColor: getSeverityColor(alert.severity) }]} />
            <View style={styles.alertContent}>
              <View style={styles.alertHeader}>
                <Text style={styles.alertType}>{alert.type} Priority</Text>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
              <Text style={styles.alertMessage}>{alert.message}</Text>
            </View>
          </TouchableOpacity>
        ))}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  markAllRead: {
    color: '#007AFF',
    fontSize: 14,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  severityIndicator: {
    width: 4,
    height: 'auto',
  },
  alertContent: {
    flex: 1,
    padding: 16,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  alertTime: {
    fontSize: 12,
    color: '#999',
  },
  alertMessage: {
    fontSize: 14,
    color: '#666',
  },
});