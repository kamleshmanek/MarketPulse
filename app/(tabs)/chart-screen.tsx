import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ChartScreen = () => {
  const navigation = useNavigation();
  const [activeTimeframe, setActiveTimeframe] = useState('1D');
  const [showIndicators, setShowIndicators] = useState(false);
  const [isWatching, setIsWatching] = useState(false);
  const [hasAlert, setHasAlert] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Mock data - replace with real data
  const stock = {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.37,
    change: 2.34,
    changePercent: 1.25,
    lastUpdated: '2 mins ago',
  };

  const isPositive = stock.change >= 0;
  const timeframes = ['1D', '5D', '1M', '6M', '1Y', 'ALL'];
  const indicators = ['RSI', 'MACD', 'SMA', 'EMA', 'BB'];

  // Mock chart data
  const chartData = {
    labels: ['', '', '', '', '', '', ''],
    datasets: [
      {
        data: [
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 100,
        ],
        color: (opacity = 1) => `rgba(0, 230, 118, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#000000',
    backgroundGradientFrom: '#000000',
    backgroundGradientTo: '#000000',
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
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

  const toggleIndicators = () => {
    Animated.timing(fadeAnim, {
      toValue: showIndicators ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
      easing: Easing.inOut(Easing.ease),
    }).start();
    setShowIndicators(!showIndicators);
  };

  const toggleWatchlist = () => {
    setIsWatching(!isWatching);
  };

  const toggleAlert = () => {
    setHasAlert(!hasAlert);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.iconButton}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.titleContainer}>
          <Text style={styles.stockSymbol}>{stock.symbol}</Text>
          <Text style={styles.stockName}>{stock.name}</Text>
        </View>
        
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            onPress={toggleWatchlist} 
            style={styles.iconButton}
          >
            <Ionicons 
              name={isWatching ? "bookmark" : "bookmark-outline"} 
              size={24} 
              color={isWatching ? "#00E676" : "#fff"} 
            />
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={toggleAlert} 
            style={[styles.iconButton, styles.alertButton]}
          >
            <Ionicons 
              name={hasAlert ? "notifications" : "notifications-outline"} 
              size={22} 
              color={hasAlert ? "#00B0FF" : "#fff"} 
            />
            {hasAlert && <View style={styles.alertDot} />}
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Price Info */}
      <ScrollView style={styles.scrollView}>
        <View style={styles.priceContainer}>
          <Text style={[styles.price, { color: isPositive ? '#00E676' : '#FF5252' }]}>
            ${stock.price.toFixed(2)}
          </Text>
          <View style={[styles.changeContainer, { backgroundColor: isPositive ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)' }]}>
            <Ionicons 
              name={isPositive ? 'caret-up' : 'caret-down'} 
              size={16} 
              color={isPositive ? '#00E676' : '#FF5252'} 
            />
            <Text style={[styles.changeText, { color: isPositive ? '#00E676' : '#FF5252' }]}>
              {Math.abs(stock.change)} ({Math.abs(stock.changePercent)}%)
            </Text>
          </View>
          <Text style={styles.updatedText}>Updated {stock.lastUpdated}</Text>
        </View>
        
        {/* Chart Area */}
        <View style={styles.chartContainer}>
          <View style={styles.chartWrapper}>
            <LineChart
              data={chartData}
              width={SCREEN_WIDTH - 32}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              withDots={false}
              withShadow={false}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLines={false}
              withHorizontalLines={true}
              fromZero={false}
            />
          </View>
          
          {/* Timeframe Selector */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.timeframeContainer}
          >
            {timeframes.map((timeframe) => (
              <TouchableOpacity
                key={timeframe}
                style={[
                  styles.timeframeButton,
                  activeTimeframe === timeframe && styles.activeTimeframeButton,
                ]}
                onPress={() => setActiveTimeframe(timeframe)}
              >
                <Text 
                  style={[
                    styles.timeframeText,
                    activeTimeframe === timeframe && styles.activeTimeframeText,
                  ]}
                >
                  {timeframe}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          {/* Technical Indicators */}
          <TouchableOpacity 
            style={styles.indicatorsButton}
            onPress={toggleIndicators}
          >
            <Text style={styles.indicatorsButtonText}>
              {showIndicators ? 'Hide Indicators' : 'Show Indicators'}
            </Text>
            <Ionicons 
              name={showIndicators ? 'chevron-up' : 'chevron-down'} 
              size={20} 
              color="#00B0FF" 
            />
          </TouchableOpacity>
          
          <Animated.View 
            style={[
              styles.indicatorsContainer,
              { 
                opacity: fadeAnim,
                height: showIndicators ? 'auto' : 0,
                marginTop: showIndicators ? 16 : 0,
              }
            ]}
          >
            {indicators.map((indicator) => (
              <TouchableOpacity key={indicator} style={styles.indicatorButton}>
                <Text style={styles.indicatorText}>{indicator}</Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </View>
      </ScrollView>
      
      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.sellButton]}
          activeOpacity={0.8}
        >
          <Text style={styles.sellButtonText}>Sell</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.buyButton]}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#00E676', '#00BFA5']}
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.buyButtonText}>Buy</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.alertButtonSmall}>
          <Ionicons name="notifications-outline" size={20} color="#00B0FF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingBottom: 80, // Add bottom padding for tab bar
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 50,
        backgroundColor: colors.surface,
  },
  iconButton: {
    padding: 8,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 16,
  },
  stockSymbol: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  stockName: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertButton: {
    marginLeft: 8,
    position: 'relative',
  },
  alertDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00B0FF',
  },
  scrollView: {
    paddingBottom: 20, // Add some extra padding at the bottom of the scroll view
    flex: 1,
  },
  priceContainer: {
    padding: 16,
  },
  price: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 8,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  updatedText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  chartContainer: {
    padding: 16,
  },
  chartWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
  },
  chart: {
    borderRadius: 8,
    marginTop: 8,
  },
  timeframeContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timeframeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeTimeframeButton: {
    backgroundColor: '#00B0FF',
  },
  timeframeText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTimeframeText: {
    color: '#000',
    fontWeight: '600',
  },
  indicatorsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  indicatorsButtonText: {
    color: '#00B0FF',
    fontSize: 14,
    fontWeight: '500',
    marginRight: 4,
  },
  indicatorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    overflow: 'hidden',
  },
  indicatorButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 176, 255, 0.1)',
    marginRight: 8,
    marginBottom: 8,
  },
  indicatorText: {
    color: '#00B0FF',
    fontSize: 12,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  gradientButton: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellButton: {
    backgroundColor: 'rgba(255, 82, 82, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 82, 82, 0.3)',
  },
  buyButton: {
    overflow: 'hidden',
  },
  sellButtonText: {
    color: '#FF5252',
    fontSize: 16,
    fontWeight: '600',
  },
  buyButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  alertButtonSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 176, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});

export default ChartScreen;
