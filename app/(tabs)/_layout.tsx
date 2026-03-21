import { Tabs } from 'expo-router';
import { View, Text, Platform, TouchableOpacity, Animated } from 'react-native';
import { useAuth } from '../../context/authContext';
import { useTheme } from '../../context/themeContext';
import { useEffect, useRef } from 'react';

const TabIcon = ({ name, focused, color }: { name: string; focused: boolean; color: string }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (focused) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.spring(translateYAnim, {
          toValue: -4,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.spring(translateYAnim, {
          toValue: 0,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [focused]);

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
      width: 60,
      height: 50,
    }}>
      <Animated.View style={{
        alignItems: 'center',
        justifyContent: 'center',
        transform: [
          { scale: scaleAnim },
          { translateY: translateYAnim }
        ],
      }}>
        <Text style={{ fontSize: 24, color, marginBottom: 2 }}>{getIcon()}</Text>
        {focused && (
          <View style={{
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: color,
            marginTop: 2,
          }} />
        )}
      </Animated.View>
    </View>
  );
};

export default function TabLayout() {
  const { user, isLoading } = useAuth();
  const { colors } = useTheme();

  if (isLoading) {
    return null;
  }

  if (!user) {
    return null;
  }
  
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.tabBarActive || '#007AFF',
        tabBarInactiveTintColor: colors.tabBarInactive || '#8E8E93',
        tabBarStyle: {
          backgroundColor: colors.tabBar || '#fff',
          borderTopWidth: 1,
          borderTopColor: colors.border || '#e0e0e0',
          paddingBottom: Platform.OS === 'ios' ? 5 : 2,
          paddingTop: 0,
          height: Platform.OS === 'ios' ? 55 : 50,
          position: 'relative',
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
          paddingVertical: 0,
          height: 50,
        },
        tabBarLabelStyle: { 
          fontSize: 10,
          fontWeight: '500',
          marginTop: 0,
          marginBottom: Platform.OS === 'ios' ? 2 : 0,
        },
        tabBarIconStyle: {
          marginTop: 0,
          marginBottom: 0,
        },
        tabBarHideOnKeyboard: false,
        // Remove custom tabBarButton to fix type error
      })}
      backBehavior="history"
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon 
              name="index" 
              focused={focused} 
              color={color} 
            />
          ),
        }}
      />
      
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon 
              name="alerts" 
              focused={focused} 
              color={color} 
            />
          ),
          tabBarBadge: 3,
          tabBarBadgeStyle: {
            backgroundColor: colors.danger || '#FF3B30',
            fontSize: 10,
            minWidth: 16,
            height: 16,
            lineHeight: 16,
            top: -2,
            right: -5,
          },
        }}
      />
      
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon 
              name="map" 
              focused={focused} 
              color={color} 
            />
          ),
        }}
      />
      
      <Tabs.Screen
        name="report"
        options={{
          title: 'Report',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon 
              name="report" 
              focused={focused} 
              color={color} 
            />
          ),
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon 
              name="profile" 
              focused={focused} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}