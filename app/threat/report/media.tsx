import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function MediaScreen() {
  const [selectedMedia, setSelectedMedia] = useState<string[]>([]);

  const mediaOptions = [
    { id: 'camera', icon: '📸', label: 'Take Photo' },
    { id: 'gallery', icon: '🖼️', label: 'Choose from Gallery' },
    { id: 'video', icon: '🎥', label: 'Record Video' },
    { id: 'audio', icon: '🎤', label: 'Record Audio' },
  ];

  const handleAddMedia = (type: string) => {
    // Simulate adding media
    setSelectedMedia([...selectedMedia, `media-${Date.now()}`]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Add Media</Text>
          <View style={{ width: 50 }} />
        </View>

        <View style={styles.content}>
          <Text style={styles.subtitle}>
            Add photos, videos, or audio to support your report
          </Text>

          <View style={styles.mediaGrid}>
            {mediaOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.mediaOption}
                onPress={() => handleAddMedia(option.id)}
              >
                <Text style={styles.mediaIcon}>{option.icon}</Text>
                <Text style={styles.mediaLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {selectedMedia.length > 0 && (
            <View style={styles.selectedMediaContainer}>
              <Text style={styles.selectedMediaTitle}>
                Added Media ({selectedMedia.length})
              </Text>
              <View style={styles.mediaPreviewGrid}>
                {selectedMedia.map((media, index) => (
                  <View key={index} style={styles.mediaPreview}>
                    <Text style={styles.mediaPreviewIcon}>📎</Text>
                    <Text style={styles.mediaPreviewText}>File {index + 1}</Text>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => {
                        const newMedia = [...selectedMedia];
                        newMedia.splice(index, 1);
                        setSelectedMedia(newMedia);
                      }}
                    >
                      <Text style={styles.removeButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>ℹ️</Text>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Privacy Notice</Text>
              <Text style={styles.infoText}>
                Media you upload will be securely stored and only used for investigation purposes.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => router.push('/threat/report/review')}
          >
            <Text style={styles.nextButtonText}>
              Next: Review Report
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => router.push('/threat/report/review')}
          >
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    fontSize: 16,
    color: '#007AFF',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    padding: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  mediaOption: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  mediaIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  mediaLabel: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  selectedMediaContainer: {
    marginBottom: 24,
  },
  selectedMediaTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  mediaPreviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  mediaPreview: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  mediaPreviewIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  mediaPreviewText: {
    fontSize: 10,
    color: '#007AFF',
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#f0f8ff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  nextButton: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipButton: {
    padding: 16,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#666',
    fontSize: 14,
  },
});