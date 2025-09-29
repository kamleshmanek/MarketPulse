import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';




const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Mock data - replace with real data
const mockHoldings = [
  { id: '1', symbol: 'AAPL', name: 'Apple Inc.', shares: 5, avgPrice: 150.25, currentPrice: 189.37, changePercent: 2.5 },
  { id: '2', symbol: 'MSFT', name: 'Microsoft Corp.', shares: 3, avgPrice: 300.50, currentPrice: 320.15, changePercent: 1.8 },
  { id: '3', symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 2, avgPrice: 125.75, currentPrice: 142.80, changePercent: -0.5 },
  { id: '4', symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 1, avgPrice: 3200.00, currentPrice: 3350.25, changePercent: 3.2 },
  { id: '5', symbol: 'TSLA', name: 'Tesla Inc.', shares: 10, avgPrice: 180.50, currentPrice: 175.30, changePercent: -2.1 },
];

const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];
const tabs = ['Holdings', 'Transactions', 'Dividends', 'Watchlist'];

const PortfolioScreen = () => {
  const navigation = useNavigation<any>();
  const [activeTimeframe, setActiveTimeframe] = useState('1M');
  const [activeTab, setActiveTab] = useState('Holdings');
  const scrollY = useRef(new Animated.Value(0)).current;

  // Calculate portfolio summary
  const portfolioValue = mockHoldings.reduce(
    (sum, holding) => sum + (holding.shares * holding.currentPrice), 0
  );
  
  const totalInvested = mockHoldings.reduce(
    (sum, holding) => sum + (holding.shares * holding.avgPrice), 0
  );
  
  const totalChange = portfolioValue - totalInvested;
  const totalChangePercent = (totalChange / totalInvested) * 100;
  const todayChange = portfolioValue * 0.0085; // Mock today's change (0.85%)

  // Mock chart data
  const generateChartData = () => {
    const data = [];
    for (let i = 0; i < 30; i++) {
      data.push(Math.random() * 10000 + 90000);
    }
    return data;
  };

  const chartData = {
    labels: Array(30).fill(''),
    datasets: [
      {
        data: generateChartData(),
        color: (opacity = 1) => `rgba(0, 230, 118, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#000000',
    backgroundGradientFrom: '#000000',
    backgroundGradientTo: '#000000',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 230, 118, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '0',
    },
    propsForBackgroundLines: {
      stroke: 'rgba(255, 255, 255, 0.1)',
    },
  };

  const renderHoldingItem = ({ item }: { item: { 
    id: string; 
    symbol: string; 
    name: string; 
    shares: number; 
    avgPrice: number; 
    currentPrice: number; 
    changePercent: number; 
  }}) => {
    const value = item.shares * item.currentPrice;
    const change = (item.currentPrice - item.avgPrice) * item.shares;
    const changePercent = ((item.currentPrice - item.avgPrice) / item.avgPrice) * 100;
    const isPositive = change >= 0;

    return (
      <TouchableOpacity 
        style={styles.holdingItem}
        onPress={() => navigation.navigate('screens/stock-detail', { symbol: item.symbol })}
      >
        <View style={styles.holdingLeft}>
          <Text style={styles.stockSymbol}>{item.symbol}</Text>
          <Text style={styles.stockName}>{item.name}</Text>
          <Text style={styles.stockShares}>{item.shares} shares</Text>
        </View>
        <View style={styles.holdingRight}>
          <Text style={styles.stockValue}>${value.toFixed(2)}</Text>
          <View style={[styles.changeContainer, { backgroundColor: isPositive ? 'rgba(0, 200, 83, 0.2)' : 'rgba(255, 82, 82, 0.2)' }]}>
            <Text style={[styles.stockChange, { color: isPositive ? '#00C853' : '#FF5252' }]}>
              {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
            </Text>
          </View>
          <Ionicons 
            name="chevron-forward" 
            size={20} 
            color="rgba(255,255,255,0.3)" 
            style={styles.chevronIcon}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
              onPress={() => navigation.openDrawer()}
        style={styles.headerButton}>
          <Ionicons name="menu" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Portfolio</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="settings-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        {/* Portfolio Summary */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryLabel}>Total Portfolio Value</Text>
          <Text style={styles.portfolioValue}>${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
          
          <View style={styles.changeRow}>
            <View style={[styles.changePill, { backgroundColor: totalChange >= 0 ? 'rgba(0, 200, 83, 0.2)' : 'rgba(255, 82, 82, 0.2)' }]}>
              <Text style={[styles.changeText, { color: totalChange >= 0 ? '#00C853' : '#FF5252' }]}>
                {totalChange >= 0 ? '+' : ''}{totalChangePercent.toFixed(2)}% (${Math.abs(totalChange).toFixed(2)})
              </Text>
            </View>
            <View style={[styles.changePill, { backgroundColor: 'rgba(100, 181, 246, 0.2)' }]}>
              <Text style={[styles.changeText, { color: '#64B5F6' }]}>
                Today: {todayChange >= 0 ? '+' : ''}{todayChange.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* Performance Chart */}
        <View style={styles.chartContainer}>
          <LineChart
            data={chartData}
            width={SCREEN_WIDTH - 32}
            height={220}
            chartConfig={chartConfig}
            withDots={false}
            withShadow={false}
            withInnerLines={false}
            withOuterLines={false}
            withVerticalLines={false}
            withHorizontalLines={false}
            bezier
            style={styles.chart}
          />
          
          <View style={styles.timeframeContainer}>
            {timeframes.map((timeframe) => (
              <TouchableOpacity
                key={timeframe}
                style={[
                  styles.timeframeButton,
                  activeTimeframe === timeframe && styles.timeframeButtonActive
                ]}
                onPress={() => setActiveTimeframe(timeframe)}
              >
                <Text 
                  style={[
                    styles.timeframeText,
                    activeTimeframe === timeframe && styles.timeframeTextActive
                  ]}
                >
                  {timeframe}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
          contentContainerStyle={styles.tabsContentContainer}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabButton,
                activeTab === tab && styles.tabButtonActive
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text 
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive
                ]}
              >
                {tab}
              </Text>
              {activeTab === tab && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Holdings List */}
        <View style={styles.holdingsContainer}>
          <FlatList
            data={mockHoldings}
            renderItem={renderHoldingItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.holdingsList}
          />
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#000" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
      },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 50,

  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  summaryContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  summaryLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    marginBottom: 4,
  },
  portfolioValue: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 12,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changePill: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chartContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  chart: {
    borderRadius: 12,
    marginBottom: 12,
  },
  timeframeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeframeButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  timeframeButtonActive: {
    backgroundColor: 'rgba(0, 230, 118, 0.2)',
  },
  timeframeText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '500',
  },
  timeframeTextActive: {
    color: '#00E676',
    fontWeight: '600',
  },
  tabsContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  tabsContentContainer: {
    paddingBottom: 4,
  },
  tabButton: {
    marginRight: 16,
    paddingVertical: 8,
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#00E676',
  },
  tabText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 16,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#00E676',
  },
  holdingsContainer: {
    padding: 16,
  },
  holdingsList: {
    paddingBottom: 80, // Space for FAB
  },
  holdingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  holdingLeft: {
    flex: 1,
  },
  holdingRight: {
    alignItems: 'flex-end',
  },
  stockSymbol: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  stockName: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    marginBottom: 6,
  },
  stockShares: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
  },
  stockValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  changeContainer: {
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignSelf: 'flex-end',
    marginBottom: 4,
  },
  stockChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  chevronIcon: {
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 88,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00E676',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
});

export default PortfolioScreen;
