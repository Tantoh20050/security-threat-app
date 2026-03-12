import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Vibration,
  Alert,
} from 'react-native';
import { router } from 'expo-router';

export default function EmergencyScreen() {
  const handleSOS = () => {
    Vibration.vibrate([0, 500, 200, 500]);
    
    Alert.alert(
      'SOS Activated',
      'Emergency services have been notified. Help is on the way.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Emergency</Text>
        <Text style={styles.subtitle}>Tap SOS button in case of emergency</Text>

        <TouchableOpacity
          style={styles.sosButton}
          onPress={handleSOS}
          activeOpacity={0.7}
        >
          <Text style={styles.sosButtonText}>SOS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.contactsButton}
          onPress={() => router.push('/emergency/contacts')}
        >
          <Text style={styles.contactsButtonText}>Emergency Contacts</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FF3B30', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 40 },
  sosButton: { width: 200, height: 200, borderRadius: 100, backgroundColor: '#FF3B30', justifyContent: 'center', alignItems: 'center', marginBottom: 30, shadowColor: '#FF3B30', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  sosButtonText: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  contactsButton: { padding: 16 },
  contactsButtonText: { color: '#007AFF', fontSize: 16, fontWeight: '500' },
});