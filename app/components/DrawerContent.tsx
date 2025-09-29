import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type DrawerItemType = {
  label: string;
  icon: string;
  route: string;
};

const drawerItems: DrawerItemType[] = [
  { label: 'Overview', icon: 'home-outline', route: '(tabs)' },
  { label: 'Holdings', icon: 'pie-chart-outline', route: '/(tabs)/portfolio' },
  { label: 'Performance', icon: 'trending-up-outline', route: '/(tabs)/chart-screen' },
  { label: 'Settings', icon: 'settings-outline', route: '/(tabs)/settings' },
];

export function DrawerContent(props: any) {
  const isActive = (route: string) => {
    const currentRoute = props.state?.routes[props.state?.index]?.name;
    return currentRoute === route.replace('/','').replace('(tabs)','index') || 
           (route === '(tabs)' && currentRoute === 'index');
  };

  return (
    <DrawerContentScrollView 
      {...props}
      contentContainerStyle={styles.container}
    >
        <View style={styles.container}>
        <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color="#00E676" />
        </View>
        <Text style={styles.headerTitle}>Welcome Back</Text>
        <Text style={styles.headerSubtitle}>Your Portfolio</Text>
      </View>
      
      <View style={styles.menuContainer}>
        {drawerItems.map((item) => {
          const active = isActive(item.route);
          return (
            <TouchableOpacity
              key={item.route}
              style={[
                styles.menuItem,
                active && styles.activeMenuItem,
              ]}
              onPress={() => props.navigation.navigate(item.route)}
            >
              <View style={[
                styles.iconContainer,
                active && styles.activeIconContainer
              ]}>
                <Ionicons 
                  name={item.icon as any} 
                  size={20} 
                  color={active ? '#00E676' : '#9CA3AF'} 
                />
              </View>
              <Text style={[
                styles.menuText,
                active && styles.activeMenuText
              ]}>
                {item.label}
              </Text>
              {active && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
        </View>
     

      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop: 20,
    // justifyContent: 'space-between',
  },
  header: {
    padding: 24,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.2)',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
  },
  menuContainer: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 4,
    position: 'relative',
  },
  activeMenuItem: {
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activeIconContainer: {
    backgroundColor: 'rgba(0, 230, 118, 0.15)',
  },
  menuText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#E5E7EB',
  },
  activeMenuText: {
    color: '#00E676',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    right: 16,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00E676',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  logoutText: {
    color: '#EF4444',
    marginLeft: 12,
    fontWeight: '500',
  },
});
