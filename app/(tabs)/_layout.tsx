import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Tabs } from 'expo-router';
import React, { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  View
} from 'react-native';

const AnimatedIcon = Animated.createAnimatedComponent(Ionicons);

const TabBarButton = ({ children, onPress, accessibilityState }: any) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const glowValue = useRef(new Animated.Value(0)).current;


  const scaleDown = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const animateGlow = useCallback(() => {
    Animated.sequence([
      Animated.timing(glowValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(glowValue, {
        toValue: 0,
        useNativeDriver: false,
      }),
    ]).start();
  }, [glowValue]);

  useEffect(() => {
    if (accessibilityState?.selected) {
      animateGlow();
    }
  }, [accessibilityState?.selected, animateGlow]);

  return (
    <TouchableWithoutFeedback
      onPressIn={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      }}
      onPressOut={scaleDown}
      onPress={() => {
        onPress();
      }}
      style={styles.tabBarButton}
    >
      <View style={styles.tabBarButtonContainer}>
        <Animated.View
          style={[
            styles.glowContainer,
            {
              opacity: glowValue,
              transform: [{ scale: scaleValue }],
            },
          ]}
        >
          <Animated.View 
            style={[
              styles.glow, 
              { 
                backgroundColor: 'rgba(0, 230, 118, 0.3)',
                opacity: glowValue 
              }
            ]} 
          />
        </Animated.View>
        <Animated.View
          style={[
            styles.iconContainer,
            {
              transform: [{ scale: scaleValue }],
            },
          ]}
        >
          {children}
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarActiveTintColor: '#00E676', 
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.5)',
        tabBarButton: (props) => <TabBarButton {...props} />,
        tabBarItemStyle: {
          height: 60,
        },
        sceneContainerStyle: {
          paddingBottom: 90, 
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Markets',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon 
              name="bar-chart" 
              size={24} 
              color={color} 
              style={{
                textShadowColor: focused ? 'rgba(0, 230, 118, 0.8)' : 'transparent',
                textShadowOffset: { width: 0, height: 50 },
                textShadowRadius: focused ? 10 : 0,
              }}
            />
          ),
        }}
      />

<Tabs.Screen
    name="stocks"
    options={{
      title: 'Stocks',
      tabBarIcon: ({ color, focused }) => (
        <AnimatedIcon
          name="trending-up-outline"
          size={24}
          color={color}
          style={{
            textShadowColor: focused ? 'rgba(0, 230, 118, 0.8)' : 'transparent',
            textShadowOffset: { width: 0, height: 50 },
            textShadowRadius: focused ? 10 : 0,
          }}
        />
      ),
    }}
  />

  {/* Chart */}
  <Tabs.Screen
    name="chart-screen"
    options={{
      title: 'Chart',
      tabBarIcon: ({ color, focused }) => (
        <AnimatedIcon
          name="stats-chart-outline"
          size={24}
          color={color}
          style={{
            textShadowColor: focused ? 'rgba(0, 230, 118, 0.8)' : 'transparent',
            textShadowOffset: { width: 0, height: 50 },
            textShadowRadius: focused ? 10 : 0,
          }}
        />
      ),
    }}
  />

<Tabs.Screen
  name="news"
  options={{
    title: 'News',
    tabBarIcon: ({ color, focused }) => (
      <AnimatedIcon 
        name="newspaper-outline" 
        size={24} 
        color={color}
        style={{
          textShadowColor: focused ? 'rgba(0, 230, 118, 0.8)' : 'transparent',
          textShadowOffset: { width: 0, height: 50 },
          textShadowRadius: focused ? 10 : 0,
        }}
      />
    ),
  }}
/>
     
      <Tabs.Screen
        name="portfolio"
        options={{
          title: 'Portfolio',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon 
              name="wallet" 
              size={24} 
              color={color}
              style={{
                textShadowColor: focused ? 'rgba(0, 230, 118, 0.8)' : 'transparent',
                textShadowOffset: { width: 0, height: 50 },
                textShadowRadius: focused ? 10 : 0,
              }}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    // position: 'absolute',
    left: 16,
    right: 16,
    bottom: 20,
    height: 70,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 10, 10, 0.95)',
    borderTopWidth: 0,
    shadowColor: '#00E676',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    paddingHorizontal: 8,
    // paddingBottom: 8,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: Platform.OS === 'ios' ? 'Avenir Next' : 'sans-serif-medium',
  },
  tabBarButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabBarButtonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    height: '100%',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  glowContainer: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
});
