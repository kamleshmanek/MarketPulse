import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';



const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Custom drawer content component
const CustomDrawerContent = (props: any) => {
  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerHeaderTitle}>MarketPulse</Text>
        <Text style={styles.drawerHeaderSubtitle}>Your Trading Companion</Text>
      </View>
      <View style={styles.drawerItemList}>
        {props.state.routeNames.map((name: string, index: number) => {
          const isFocused = props.state.index === index;
          const onPress = () => {
            props.navigation.navigate(name);
          };

          let iconName = 'list';
          if (name === 'Charts') iconName = 'stats-chart';
          if (name === 'Portfolio') iconName = 'wallet';

          return (
            <TouchableOpacity
              key={name}
              style={[
                styles.drawerItem,
                isFocused && styles.drawerItemFocused
              ]}
              onPress={onPress}
            >
              <Ionicons 
                name={iconName as any} 
                size={24} 
                color={isFocused ? '#00E676' : 'rgba(255, 255, 255, 0.7)'} 
                style={styles.drawerIcon}
              />
              <Text 
                style={[
                  styles.drawerLabel,
                  { color: isFocused ? '#00E676' : 'rgba(255, 255, 255, 0.7)' }
                ]}
              >
                {name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.drawerFooter}>
        <Text style={styles.drawerFooterText}>MarketPulse v1.0.0</Text>
      </View>
    </View>
  );
};

const AppDrawer = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        overlayColor: 'rgba(0, 0, 0, 0.7)',
        drawerStyle: {
          backgroundColor: '#121212',
          width: 280,
        },
        sceneContainerStyle: {
          backgroundColor: '#000000',
        },
      }}
    >
     
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#121212',
  },
  drawerHeader: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E1E',
  },
  drawerHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  drawerHeaderSubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  drawerItemList: {
    flex: 1,
    paddingTop: 20,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  drawerItemFocused: {
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
  },
  drawerIcon: {
    marginRight: 15,
    width: 24,
  },
  drawerLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#1E1E1E',
  },
  drawerFooterText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default AppDrawer;
