import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Dimensions,
  Platform,
} from 'react-native';

// Correct import for Expo
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

// Define the region for the map (example: New York City)
const INITIAL_REGION = {
  latitude: 40.7128,
  longitude: -74.0060,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

// Sample markers data
const MARKERS = [
  {
    id: 1,
    coordinate: { latitude: 40.7128, longitude: -74.0060 },
    title: 'Downtown Area',
    description: 'Suspicious activity reported',
    severity: 'high',
    time: '10 minutes ago',
    type: 'alert',
  },
  {
    id: 2,
    coordinate: { latitude: 40.7200, longitude: -74.0100 },
    title: 'Shopping Mall',
    description: 'Unusual behavior detected',
    severity: 'medium',
    time: '25 minutes ago',
    type: 'alert',
  },
  {
    id: 3,
    coordinate: { latitude: 40.7050, longitude: -74.0150 },
    title: 'School Zone',
    description: 'Suspicious vehicle',
    severity: 'high',
    time: '1 hour ago',
    type: 'alert',
  },
  {
    id: 4,
    coordinate: { latitude: 40.7150, longitude: -74.0200 },
    title: 'Safe Zone',
    description: 'Designated safe area',
    severity: 'safe',
    time: 'Active',
    type: 'safe',
  },
  {
    id: 5,
    coordinate: { latitude: 40.7100, longitude: -74.0250 },
    title: 'Safe Zone',
    description: 'Well-lit area with security',
    severity: 'safe',
    time: 'Active',
    type: 'safe',
  },
];

export default function MapScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedMarker, setSelectedMarker] = useState(null);

  const getMarkerColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#FF3B30';
      case 'medium': return '#FF9500';
      case 'low': return '#FFCC00';
      case 'safe': return '#4CAF50';
      default: return '#007AFF';
    }
  };

  const getMarkerEmoji = (type: string, severity: string) => {
    if (type === 'safe') return '✅';
    switch (severity) {
      case 'high': return '🔴';
      case 'medium': return '🟠';
      case 'low': return '🟡';
      default: return '⚠️';
    }
  };

  const filteredMarkers = MARKERS.filter(marker => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'alerts') return marker.type === 'alert';
    if (selectedFilter === 'safe') return marker.type === 'safe';
    return true;
  });

  const handleMarkerPress = (marker: any) => {
    setSelectedMarker(marker);
    Alert.alert(
      marker.title,
      `${marker.description}\n\nTime: ${marker.time}`,
      [
        { text: 'View Details', onPress: () => console.log('View details', marker) },
        { text: 'Close', style: 'cancel' },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Map View */}
      <View style={styles.mapContainer}>
        <MapView
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          style={styles.map}
          initialRegion={INITIAL_REGION}
          showsUserLocation={true}
          showsMyLocationButton={true}
          showsCompass={true}
          showsScale={true}
          showsBuildings={true}
          showsTraffic={false}
          showsIndoors={false}
        >
          {filteredMarkers.map((marker) => (
            <Marker
              key={marker.id}
              coordinate={marker.coordinate}
              title={marker.title}
              description={marker.description}
              onPress={() => handleMarkerPress(marker)}
            >
              <View style={[
                styles.customMarker,
                { backgroundColor: getMarkerColor(marker.severity) }
              ]}>
                <Text style={styles.markerEmoji}>
                  {getMarkerEmoji(marker.type, marker.severity)}
                </Text>
              </View>
            </Marker>
          ))}
        </MapView>

        {/* Map Controls */}
        <View style={styles.mapControls}>
          <TouchableOpacity 
            style={styles.myLocationButton}
            onPress={() => console.log('Zoom to user location')}
          >
            <Text style={styles.myLocationButtonText}>📍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'all' && styles.filterButtonActive]}
          onPress={() => setSelectedFilter('all')}
        >
          <Text style={[styles.filterText, selectedFilter === 'all' && styles.filterTextActive]}>
            All
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'alerts' && styles.filterButtonActive]}
          onPress={() => setSelectedFilter('alerts')}
        >
          <Text style={[styles.filterText, selectedFilter === 'alerts' && styles.filterTextActive]}>
            Alerts
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'safe' && styles.filterButtonActive]}
          onPress={() => setSelectedFilter('safe')}
        >
          <Text style={[styles.filterText, selectedFilter === 'safe' && styles.filterTextActive]}>
            Safe Zones
          </Text>
        </TouchableOpacity>
      </View>

      {/* Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FF3B30' }]} />
          <Text style={styles.legendText}>High Risk</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FF9500' }]} />
          <Text style={styles.legendText}>Medium Risk</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FFCC00' }]} />
          <Text style={styles.legendText}>Low Risk</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
          <Text style={styles.legendText}>Safe Zone</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mapContainer: {
    height: height * 0.5,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  mapControls: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    zIndex: 10,
  },
  myLocationButton: {
    backgroundColor: '#fff',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  myLocationButtonText: {
    fontSize: 24,
  },
  customMarker: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  markerEmoji: {
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
  },
  filterTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  legendText: {
    fontSize: 11,
    color: '#666',
  },
});