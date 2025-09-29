import { colors } from '@/theme/colors';
import {
  Ionicons
} from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

// Mock data - in a real app, this would come from an API
const stockData = {
  symbol: 'AAPL',
  name: 'Apple Inc.',
  price: 189.37,
  change: 2.34,
  changePercent: 1.25,
  marketCap: '2.89T',
  peRatio: 31.45,
  dividendYield: 0.52,
  high52Week: 198.23,
  low52Week: 124.17,
  volume: '45.2M',
  avgVolume: '58.7M',
  about: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company offers iPhone, a line of smartphones; Mac, a line of personal computers; iPad, a line of multi-purpose tablets; and wearables, home, and accessories comprising AirPods, Apple TV, Apple Watch, Beats products, and HomePod.',
  chartData: {
    labels: ['1M', '3M', '6M', '1Y', 'YTD'],
    datasets: [
      {
        data: [
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
        ],
      },
    ],
  },
  news: [
    {
      id: '1',
      title: 'Apple announces new MacBook Pro with M3 chip',
      source: 'TechCrunch',
      timeAgo: '2h ago',
    },
    {
      id: '2',
      title: 'Apple reports record Q4 earnings, beats expectations',
      source: 'CNBC',
      timeAgo: '1d ago',
    },
  ],
};

const chartConfig = {
  backgroundGradientFrom: colors.surface,
  backgroundGradientTo: colors.surface,
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(0, 229, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: colors.primary,
  },
};

const { width } = Dimensions.get('window');

const StatItem = ({ label, value, change, isPositive }: { label: string; value: string | number; change?: string; isPositive?: boolean }) => (
  <View style={styles.statItem}>
    <Text style={styles.statLabel}>{label}</Text>
    <View style={styles.statValueContainer}>
      <Text style={styles.statValue}>{value}</Text>
      {change && (
        <View style={[
          styles.changeBadge,
          { 
            backgroundColor: isPositive ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)',
          }
        ]}>
          <Text style={[
            styles.changeText,
            { color: isPositive ? colors.success : colors.error }
          ]}>
            {isPositive ? '↑' : '↓'} {change}
          </Text>
        </View>
      )}
    </View>
  </View>
);

export default function StockDetailScreen() {
  const navigation = useNavigation();
  const router = useRouter();
  
  // Hide header for this screen
  React.useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);
  const [activeTab, setActiveTab] = useState('chart');
  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');

  const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];
  const isPositive = stockData.change >= 0;

  const handleBuy = () => {
    // Handle buy action
    console.log('Buy:', stockData.symbol);
  };

  const handleSell = () => {
    // Handle sell action
    console.log('Sell:', stockData.symbol);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${stockData.symbol} stock: $${stockData.price} (${isPositive ? '+' : ''}${stockData.changePercent}%)`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'chart':
        return (
          <View style={styles.chartContainer}>
            <View style={styles.chartHeader}>
              <View>
                <View style={styles.priceContainer}>
                  <Text style={styles.price}>${stockData.price.toFixed(2)}</Text>
                  <View style={[
                    styles.changeContainer,
                    { 
                      backgroundColor: isPositive ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)'
                    }
                  ]}>
                    <Text style={[
                      styles.changeText,
                      { color: isPositive ? colors.success : colors.error }
                    ]}>
                      {isPositive ? '↑' : '↓'} {Math.abs(stockData.change).toFixed(2)} ({isPositive ? '+' : ''}{stockData.changePercent}%)
                    </Text>
                  </View>
                </View>
                <Text style={styles.marketHours}>Market Open • As of 4:00 PM EDT</Text>
              </View>
              <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
                <Ionicons 
                  name={isFavorite ? "star" : "star-outline"} 
                  size={24} 
                  color={isFavorite ? colors.warning : colors.onSurfaceVariant} 
                />
              </TouchableOpacity>
            </View>
            
            <View style={styles.timeframeContainer}>
              {timeframes.map((timeframe) => (
                <TouchableOpacity
                  key={timeframe}
                  style={[
                    styles.timeframeButton,
                    selectedTimeframe === timeframe && styles.activeTimeframeButton
                  ]}
                  onPress={() => setSelectedTimeframe(timeframe)}
                >
                  <Text style={[
                    styles.timeframeText,
                    selectedTimeframe === timeframe && styles.activeTimeframeText
                  ]}>
                    {timeframe}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <View style={styles.chartWrapper}>
              <LineChart
                data={stockData.chartData}
                width={width - 32}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
                withDots={false}
                withShadow={false}
                withInnerLines={false}
                withOuterLines={false}
                withHorizontalLabels={true}
                withVerticalLabels={true}
                yAxisLabel="$"
                yAxisSuffix=""
                segments={4}
                fromZero={false}
              />
            </View>
            
            <View style={styles.statsGrid}>
              <StatItem label="Market Cap" value={`$${stockData.marketCap}`} />
              <StatItem label="P/E Ratio" value={stockData.peRatio} />
              <StatItem label="52W High" value={`$${stockData.high52Week}`} />
              <StatItem label="Dividend Yield" value={`${stockData.dividendYield}%`} />
              <StatItem label="52W Low" value={`$${stockData.low52Week}`} />
              <StatItem label="Volume" value={stockData.volume} />
            </View>
          </View>
        );
      
      case 'news':
        return (
          <View style={styles.newsContainer}>
            {stockData.news.map((item) => (
              <TouchableOpacity key={item.id} style={styles.newsItem}>
                <View>
                  <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
                  <View style={styles.newsFooter}>
                    <Text style={styles.newsSource}>{item.source}</Text>
                    <Text style={styles.newsTime}>{item.timeAgo}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.onSurfaceVariant} />
              </TouchableOpacity>
            ))}
          </View>
        );
      
      case 'analysis':
        return (
          <View style={styles.analysisContainer}>
            <Text style={styles.sectionTitle}>Analyst Ratings</Text>
            <View style={styles.ratingContainer}>
              <View style={styles.ratingItem}>
                <Text style={styles.ratingValue}>4.8</Text>
                <Text style={styles.ratingLabel}>Buy</Text>
                <View style={styles.ratingBarContainer}>
                  <View style={[styles.ratingBar, { width: '80%' }]} />
                </View>
              </View>
              <View style={styles.ratingItem}>
                <Text style={styles.ratingValue}>3.2</Text>
                <Text style={styles.ratingLabel}>Hold</Text>
                <View style={styles.ratingBarContainer}>
                  <View style={[styles.ratingBar, { width: '60%', backgroundColor: colors.onSurfaceVariant }]} />
                </View>
              </View>
              <View style={styles.ratingItem}>
                <Text style={styles.ratingValue}>1.5</Text>
                <Text style={styles.ratingLabel}>Sell</Text>
                <View style={styles.ratingBarContainer}>
                  <View style={[styles.ratingBar, { width: '30%', backgroundColor: colors.error }]} />
                </View>
              </View>
            </View>
            
            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Key Metrics</Text>
            <View style={styles.metricsGrid}>
              <View style={styles.metricItem}>
                <Text style={styles.metricValue}>1.45</Text>
                <Text style={styles.metricLabel}>Beta</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricValue}>$5.67</Text>
                <Text style={styles.metricLabel}>EPS</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricValue}>28%</Text>
                <Text style={styles.metricLabel}>ROE</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricValue}>$394B</Text>
                <Text style={styles.metricLabel}>Revenue</Text>
              </View>
            </View>
          </View>
        );
      
      default:
        return null;
    }
  };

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
        
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{stockData.symbol}</Text>
          <Text style={styles.headerSubtitle}>{stockData.name}</Text>
        </View>
        
        <TouchableOpacity style={styles.headerButton} onPress={handleShare}>
          <Ionicons name="share-social-outline" size={22} color={colors.onBackground} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'chart' && styles.activeTab]}
          onPress={() => setActiveTab('chart')}
        >
          <Ionicons 
            name="bar-chart" 
            size={20} 
            color={activeTab === 'chart' ? colors.primary : colors.onSurfaceVariant} 
          />
          <Text style={[styles.tabText, activeTab === 'chart' && styles.activeTabText]}>
            Chart
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'news' && styles.activeTab]}
          onPress={() => setActiveTab('news')}
        >
          <Ionicons 
            name="newspaper-outline" 
            size={20} 
            color={activeTab === 'news' ? colors.primary : colors.onSurfaceVariant} 
          />
          <Text style={[styles.tabText, activeTab === 'news' && styles.activeTabText]}>
            News
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'analysis' && styles.activeTab]}
          onPress={() => setActiveTab('analysis')}
        >
          <Ionicons 
            name="analytics-outline" 
            size={20} 
            color={activeTab === 'analysis' ? colors.primary : colors.onSurfaceVariant} 
          />
          <Text style={[styles.tabText, activeTab === 'analysis' && styles.activeTabText]}>
            Analysis
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          renderContent()
        )}
        
        {activeTab === 'chart' && (
          <View style={styles.aboutContainer}>
            <Text style={styles.sectionTitle}>About {stockData.symbol}</Text>
            <Text style={styles.aboutText} numberOfLines={5}>
              {stockData.about}
            </Text>
            <TouchableOpacity>
              <Text style={styles.readMore}>Read more</Text>
            </TouchableOpacity>
          </View>
        )}
        </ScrollView>
        
        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.sellButton]}
            onPress={handleSell}
          >
            <Text style={styles.sellButtonText}>Sell</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.buyButton]}
            onPress={handleBuy}
          >
            <LinearGradient
              colors={[colors.primary, colors.primaryVariant]}
              style={styles.gradientButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.buyButtonText}>Buy</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.onBackground,
    fontSize: 20,
    fontWeight: '600',
  },
  headerSubtitle: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    marginTop: 2,
  },
  tabsContainer: {
    flexDirection: 'row',
    // backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  activeTabText: {
    color: colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  chartContainer: {
    padding: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  price: {
    color: colors.onBackground,
    fontSize: 28,
    fontWeight: 'bold',
    marginRight: 12,
  },
  changeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  marketHours: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  timeframeContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceVariant,
    borderRadius: 8,
    padding: 4,
    marginBottom: 16,
  },
  timeframeButton: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeTimeframeButton: {
    backgroundColor: colors.primary,
  },
  timeframeText: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
  },
  activeTimeframeText: {
    color: '#000',
    fontWeight: '600',
  },
  chartWrapper: {
    backgroundColor: colors.surfaceVariant,
    borderRadius: 16,
    // padding: 12,
    marginBottom: 16,
    overflow: 'hidden',
    height:220
  },
  chart: {
    // marginVertical: 8,
    borderRadius: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
    marginBottom: 8,
  },
  statItem: {
    width: '50%',
    padding: 8,
  },
  statLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: colors.onBackground,
    fontSize: 16,
    fontWeight: '600',
  },
  statValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  newsContainer: {
    padding: 16,
  },
  newsItem: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newsTitle: {
    color: colors.onBackground,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    maxWidth: '90%',
  },
  newsFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newsSource: {
    color: colors.primary,
    fontSize: 12,
    marginRight: 8,
  },
  newsTime: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  analysisContainer: {
    padding: 16,
  },
  sectionTitle: {
    color: colors.onBackground,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  ratingContainer: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
  },
  ratingItem: {
    marginBottom: 16,
  },
  ratingValue: {
    color: colors.onBackground,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    marginBottom: 4,
  },
  ratingBarContainer: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  ratingBar: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  metricItem: {
    width: '50%',
    padding: 8,
  },
  metricValue: {
    color: colors.onBackground,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  metricLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  aboutContainer: {
    padding: 16,
    backgroundColor: colors.surface,
    marginTop: 8,
  },
  aboutText: {
    color: colors.onBackground,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  readMore: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  gradientButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    height: '100%',
  },
  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
    justifyContent:"center"
  },
  sellButton: {
    backgroundColor: 'rgba(255, 82, 82, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 82, 82, 0.3)',
  },
  buyButton: {
    overflow: 'hidden',
  },
  gradientButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellButtonText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: '600',
  },
  buyButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});
