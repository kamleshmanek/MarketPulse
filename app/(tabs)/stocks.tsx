import { colors } from '@/theme/colors';
import type { RootStackParamList } from '@/types/navigation';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// Mock data - in a real app, this would come from an API
const stocksData = [
  { 
    id: '1', 
    symbol: 'AAPL', 
    name: 'Apple Inc.', 
    price: 189.37, 
    change: 2.34, 
    changePercent: 1.25,
    volume: '45.2M',
    sparkline: [180, 182, 181, 183, 185, 184, 189.37]
  },
  { 
    id: '2', 
    symbol: 'TSLA', 
    name: 'Tesla, Inc.', 
    price: 245.01, 
    change: -5.67, 
    changePercent: -2.31,
    volume: '32.1M',
    sparkline: [250, 248, 245, 242, 243, 240, 245.01]
  },
  { 
    id: '3', 
    symbol: 'NVDA', 
    name: 'NVIDIA Corporation', 
    price: 450.05, 
    change: 12.34, 
    changePercent: 2.82,
    volume: '28.7M',
    sparkline: [435, 440, 438, 442, 445, 448, 450.05]
  },
  { 
    id: '4', 
    symbol: 'MSFT', 
    name: 'Microsoft Corporation', 
    price: 326.78, 
    change: 3.21, 
    changePercent: 0.99,
    volume: '22.3M',
    sparkline: [320, 322, 325, 323, 324, 325, 326.78]
  },
  { 
    id: '5', 
    symbol: 'AMZN', 
    name: 'Amazon.com, Inc.', 
    price: 134.45, 
    change: -1.23, 
    changePercent: -0.91,
    volume: '38.9M',
    sparkline: [135, 134, 133, 132, 133.5, 134, 134.45]
  },
];

const tabs = ['All', 'Gainers', 'Losers', 'Crypto', 'Forex'];

type StockItemProps = {
  item: {
    id: string;
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    volume: string;
    sparkline: number[];
  };
  onPress: () => void;
};

const StockItem = ({ item, onPress }: StockItemProps) => {
  const isPositive = item.change >= 0;
  
  return (
    <TouchableOpacity 
      style={styles.stockItem}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.stockInfo}>
        <View>
          <Text style={styles.stockSymbol}>{item.symbol}</Text>
          <Text style={styles.stockName} numberOfLines={1}>{item.name}</Text>
        </View>
        <View style={styles.stockPriceContainer}>
          <Text style={styles.stockPrice}>${item.price.toFixed(2)}</Text>
          <View style={[
            styles.changeContainer,
            { backgroundColor: isPositive ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)' }
          ]}>
            <Text style={[
              styles.changeText,
              { color: isPositive ? colors.success : colors.error }
            ]}>
              {isPositive ? '↑' : '↓'} {Math.abs(item.changePercent).toFixed(2)}%
            </Text>
          </View>
        </View>
      </View>
      
      {/* Sparkline placeholder - in a real app, you'd use a charting library */}
      <View style={styles.sparklineContainer}>
        {item.sparkline.map((value, index) => {
          const min = Math.min(...item.sparkline);
          const max = Math.max(...item.sparkline);
          const height = ((value - min) / (max - min)) * 30 || 5;
          return (
            <View 
              key={index}
              style={[
                styles.sparklineBar,
                { 
                  height,
                  backgroundColor: isPositive ? colors.success : colors.error,
                  opacity: 0.7 + (index / item.sparkline.length) * 0.3
                }
              ]}
            />
          );
        })}
      </View>
    </TouchableOpacity>
  );
};

type StocksScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'screens/stock-detail'>;

export default function StocksScreen() {
  const navigation = useNavigation<StocksScreenNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const filteredStocks = React.useMemo(() => 
    stocksData.filter(stock => 
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
    ).sort((a, b) => {
      if (sortBy === 'price') return b.price - a.price;
      if (sortBy === 'change') return b.changePercent - a.changePercent;
      if (sortBy === 'volume') return parseFloat(b.volume) - parseFloat(a.volume);
      return 0;
    }),
    [searchQuery, sortBy]
  );
  
  // Filter stocks based on active tab
  const filteredByTab = React.useMemo(() => {
    switch (activeTab) {
      case 'Gainers':
        return [...filteredStocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
      case 'Losers':
        return [...filteredStocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);
      case 'Crypto':
        return filteredStocks.filter(stock => 
          ['BTC', 'ETH', 'SOL', 'ADA', 'DOT'].includes(stock.symbol)
        );
      case 'Forex':
        return filteredStocks.filter(stock => 
          ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD'].includes(stock.symbol)
        );
      default:
        return filteredStocks;
    }
  }, [filteredStocks, activeTab]);

  const renderTab = (tab: string) => (
    <TouchableOpacity
      key={tab}
      style={[styles.tab, activeTab === tab && styles.activeTab]}
      onPress={() => setActiveTab(tab)}
    >
      <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
        {tab}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.onBackground} />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Stocks</Text>
        
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="search" size={24} color={colors.onBackground} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons 
            name="search" 
            size={20} 
            color={colors.onSurfaceVariant} 
            style={styles.searchIcon} 
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search stocks..."
            placeholderTextColor={colors.onSurfaceVariant}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity 
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Ionicons name="close-circle" size={18} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <MaterialCommunityIcons 
            name={showFilters ? "filter-remove" : "filter-variant"} 
            size={24} 
            color={showFilters ? colors.primary : colors.onBackground} 
          />
        </TouchableOpacity>
      </View>

      {/* Filter Dropdown */}
      {showFilters && (
        <View style={styles.filterContainer}>
          <Text style={styles.filterTitle}>Sort By:</Text>
          <View style={styles.filterOptions}>
            {[
              { id: 'default', label: 'Default' },
              { id: 'price', label: 'Price' },
              { id: 'change', label: '% Change' },
              { id: 'volume', label: 'Volume' },
            ].map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.filterOption,
                  sortBy === option.id && styles.activeFilterOption
                ]}
                onPress={() => {
                  setSortBy(option.id);
                  setShowFilters(false);
                }}
              >
                <Text style={[
                  styles.filterOptionText,
                  sortBy === option.id && styles.activeFilterOptionText
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabsOuterContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {tabs.map(renderTab)}
        </ScrollView>
      </View>

      {/* Stock List */}
      <FlatList
        data={filteredByTab}
        renderItem={({ item }) => (
          <StockItem 
            item={item} 
            onPress={() => {
                          // Navigate to stock detail screen
              navigation.navigate('screens/stock-detail', { symbol: item.symbol });
            }} 
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => {
          // Handle add to watchlist
          console.log('Add to watchlist');
        }}
      >
        <LinearGradient
          colors={[colors.primary, colors.primaryVariant]}
          style={styles.fabGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="add" size={28} color="#000" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.onBackground,
    fontSize: 20,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 8,
    // backgroundColor: colors.surface,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
    marginRight: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: colors.onBackground,
    fontSize: 16,
    height: '100%',
  },
  clearButton: {
    padding: 4,
  },
  filterButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
    borderRadius: 12,
  },
  filterContainer: {
    backgroundColor: colors.surfaceVariant,
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  filterTitle: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  filterOption: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 8,
    marginBottom: 8,
  },
  activeFilterOption: {
    backgroundColor: colors.primary,
  },
  filterOptionText: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
  },
  activeFilterOptionText: {
    color: '#000',
    fontWeight: '600',
  },
  tabsOuterContainer: {
    // backgroundColor: colors.surface,
    borderBottomWidth: 1,
    // borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  tabsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#000',
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingBottom: 80,
  },
  stockItem: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  stockInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  stockSymbol: {
    color: colors.onBackground,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  stockName: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    maxWidth: width * 0.5,
  },
  stockPriceContainer: {
    alignItems: 'flex-end',
  },
  stockPrice: {
    color: colors.onBackground,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  changeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-end',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sparklineContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 30,
    marginTop: 8,
  },
  sparklineBar: {
    width: 4,
    marginRight: 2,
    borderRadius: 2,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
