import { Tabs } from 'expo-router';
import { View, Text, Platform, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/authContext';
import { useTheme } from '../../context/themeContext';
import { router } from 'expo-router';

const TabIcon = ({ name, focused, color }: { name: string; focused: boolean; color: string }) => {
  const getIcon = () => {
    switch (name) {
      case 'index': return '🏠';
      case 'alerts': return '⚠️';
      case 'map': return '🗺️';
      case 'report': return '📝';
      case 'profile': return '👤';
      default: return '📱';
    }
  };

  return (
    <View style={{ 
      alignItems: 'center', 
      justifyContent: 'center',
      marginTop: -8,
    }}>
      <Text style={{ fontSize: 22, color, marginBottom: 2 }}>{getIcon()}</Text>
    </View>
  );
};

export default function TabLayout() {
  const { user, isLoading } = useAuth();
  const { colors, isDarkMode } = useTheme();

  if (isLoading) {
    return null;
  }

  if (!user) {
    return null;
  }
  
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: Platform.OS === 'ios' ? 8 : 4,
          paddingTop: 4,
          height: Platform.OS === 'ios' ? 70 : 60,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
        tabBarLabelStyle: { 
          fontSize: 10,
          fontWeight: '500',
          marginTop: 0,
          marginBottom: Platform.OS === 'ios' ? 4 : 2,
        },
        tabBarIconStyle: {
          marginTop: 0,
          marginBottom: 0,
        },
        headerStyle: { 
          backgroundColor: colors.headerBackground,
          elevation: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
        },
        headerTitleStyle: { 
          fontSize: 18, 
          fontWeight: '600', 
          color: colors.headerText,
        },
        headerRight: () => (
          <TouchableOpacity 
            style={{ marginRight: 16 }}
            onPress={() => router.push('/emergency' as any)}
          >
            <View style={{ 
              backgroundColor: colors.danger, 
              paddingHorizontal: 12, 
              paddingVertical: 6, 
              borderRadius: 20 
            }}>
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>SOS</Text>
            </View>
          </TouchableOpacity>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTitle: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="index" focused={focused} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          headerTitle: 'Security Alerts',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="alerts" focused={focused} color={color} />
          ),
          tabBarBadge: 3,
          tabBarBadgeStyle: {
            backgroundColor: colors.danger,
            fontSize: 10,
            minWidth: 16,
            height: 16,
            lineHeight: 16,
            top: -2,
          },
        }}
      />
      
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          headerTitle: 'Security Map',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="map" focused={focused} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="report"
        options={{
          title: 'Report',
          headerTitle: 'Report Incident',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="report" focused={focused} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'My Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="profile" focused={focused} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}