import { MarketIndexCard } from '@/components/MarketIndexCard';
import { NewsCard } from '@/components/NewsCard';
import { StockCard } from '@/components/StockCard';
import { colors } from '@/theme/colors';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Mock data - in a real app, this would come from an API
const marketIndices = [
  { id: '1', name: 'S&P 500', value: 4535.43, change: 12.34, changePercent: 0.27 },
  { id: '2', name: 'NASDAQ', value: 14141.48, change: -23.45, changePercent: -0.17 },
  { id: '3', name: 'DOW', value: 34061.32, change: 45.67, changePercent: 0.13 },
  { id: '4', name: 'BTC/USD', value: 42356.78, change: 1234.56, changePercent: 3.01 },
];

const watchlist = [
  { 
    id: '1', 
    symbol: 'AAPL', 
    name: 'Apple Inc.', 
    price: 189.37, 
    change: 2.34, 
    changePercent: 1.25 
  },
  { 
    id: '2', 
    symbol: 'TSLA', 
    name: 'Tesla, Inc.', 
    price: 245.01, 
    change: -5.67, 
    changePercent: -2.31 
  },
  { 
    id: '3', 
    symbol: 'NVDA', 
    name: 'NVIDIA Corporation', 
    price: 450.05, 
    change: 12.34, 
    changePercent: 2.82 
  },
];

const news = [
  {
    id: '1',
    title: 'Fed signals potential rate cuts in 2024 as inflation cools',
    source: 'Bloomberg',
    timeAgo: '2h ago',
  },
  {
    id: '2',
    title: 'Tech stocks rally as AI investments drive earnings growth',
    source: 'CNBC',
    timeAgo: '4h ago',
  },
  {
    id: '3',
    title: 'Bitcoin surges past $42,000 amid ETF approval speculation',
    source: 'CoinDesk',
    timeAgo: '6h ago',
  },
];

interface MarketIndex {
  id: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

interface Stock {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

interface NewsItem {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
}

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation<any>();
  

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate network request
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const renderMarketIndex = ({ item }: { item: MarketIndex }) => (
    <MarketIndexCard 
      name={item.name}
      value={item.value}
      change={item.change}
      changePercent={item.changePercent}
    />
  );

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <NewsCard
      title={item.title}
      source={item.source}
      timeAgo={item.timeAgo}
      onPress={() => {
        
        navigation.navigate('screens/stock-detail')
        console.log('News item pressed:', item.title);
      }}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            style={styles.logoGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.logoText}>MP</Text>
          </LinearGradient>
          <Text style={styles.appName}>MarketPulse</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="search" size={24} color={colors.onBackground} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="person-circle-outline" size={24} color={colors.onBackground} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {/* Market Overview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Market Overview</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={marketIndices}
            renderItem={renderMarketIndex}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.marketIndicesList}
          />
        </View>

        {/* Watchlist */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Watchlist</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {watchlist.map((stock: Stock) => (
            <StockCard
              key={stock.id}
              symbol={stock.symbol}
              name={stock.name}
              price={stock.price}
              change={stock.change}
              changePercent={stock.changePercent}
            />
          ))}
        </View>

        {/* Quick Actions */}
        <View style={[styles.section, { marginBottom: 16 }]}>
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: 'rgba(0, 229, 255, 0.1)' }]}>
              <LinearGradient
                colors={[colors.primary, colors.primaryVariant]}
                style={styles.actionButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialIcons name="add" size={24} color="#000" />
              </LinearGradient>
              <Text style={styles.actionButtonText}>Buy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: 'rgba(255, 82, 82, 0.1)' }]}>
              <LinearGradient
                colors={[colors.error, '#D32F2F']}
                style={styles.actionButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialIcons name="remove" size={24} color="#000" />
              </LinearGradient>
              <Text style={styles.actionButtonText}>Sell</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: 'rgba(124, 77, 255, 0.1)' }]}>
              <LinearGradient
                colors={[colors.secondary, '#5E35B1']}
                style={styles.actionButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name="star-outline" size={20} color="#000" />
              </LinearGradient>
              <Text style={styles.actionButtonText}>Watchlist</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* News */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Market News</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={news}
            renderItem={renderNewsItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.newsList}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoGradient: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logoText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  appName: {
    color: colors.onBackground,
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 20,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.onBackground,
    fontSize: 18,
    fontWeight: '600',
  },
  seeAll: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  marketIndicesList: {
    paddingRight: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  actionButtonGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionButtonText: {
    color: colors.onBackground,
    fontSize: 12,
    fontWeight: '500',
  },
  newsList: {
    paddingRight: 20,
  },
});
