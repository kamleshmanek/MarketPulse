import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { FlatList, Image, RefreshControl, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Mock data - replace with actual API call
const mockNews = [
  {
    id: '1',
    title: 'Bitcoin Surges Past $50,000 as Institutional Interest Grows',
    summary: 'Major financial institutions continue to show interest in cryptocurrency, driving prices higher.',
    timeAgo: '2h ago',
    imageUrl: 'https://i.cdn.newsbytesapp.com/images/l56820250129153129.png',
    content: 'Bitcoin has broken through the $50,000 resistance level as institutional investors increase their exposure to digital assets. Analysts suggest this trend may continue as more traditional finance firms enter the space.'
  },
  {
    id: '2',
    title: 'Stock Market Hits Record High on Positive Economic Data',
    summary: 'Major indices reach all-time highs following better-than-expected jobs report.',
    timeAgo: '5h ago',
    imageUrl: 'https://images.moneycontrol.com/static-mcnews/2023/09/stocks_market-stock_stock-770x433.jpg?impolicy=website&width=770&height=431',
    content: 'The S&P 500 and NASDAQ both reached record highs today as investors reacted to strong economic indicators. Analysts remain cautiously optimistic about continued growth in the coming quarters.'
  },
  {
    id: '3',
    title: 'Tesla Unveils Next-Gen Electric Vehicle with 600-Mile Range',
    summary: 'Tesla announces its new EV model, boasting the longest range yet in the electric vehicle market.',
    timeAgo: '30m ago',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP4sNBfJ0z_4WUCzSatuIWOf8ntwRKJuSGlw&s',
    content: 'Tesla has introduced its latest electric vehicle, capable of traveling up to 600 miles on a single charge. The company claims advanced battery tech and improved efficiency, setting a new benchmark in the EV industry.'
  },
  {
    id: '4',
    title: 'Apple Reports Record Quarterly Revenue Driven by iPhone Sales',
    summary: 'Apple’s earnings surpass expectations, led by strong iPhone and services revenue.',
    timeAgo: '1h ago',
    imageUrl: 'https://feeds.abplive.com/onecms/images/uploaded-images/2024/08/02/57031b57db7933836af57776353120c01722597950012555_original.png?impolicy=abp_cdn&imwidth=1200',
    content: 'Apple has posted record revenue for the quarter, attributing the growth to strong iPhone demand and growth in its services segment. Analysts expect Apple to continue performing strongly in the upcoming fiscal quarters.'
  },
  {
    id: '5',
    title: 'Global Oil Prices Dip Amid Supply Surplus Concerns',
    summary: 'Crude oil prices decline as markets react to higher-than-expected production numbers.',
    timeAgo: '3h ago',
    imageUrl: 'https://libertystreeteconomics.newyorkfed.org/wp-content/uploads/sites/2/2022/06/LSE_2022_oil-prices_groen_460.jpg?w=460',
    content: 'Oil prices have fallen after reports indicated a surplus in global crude production. Economists warn that prolonged oversupply could pressure energy markets, potentially affecting fuel costs worldwide.'
  },
  {
    id: '6',
    title: 'NASA Prepares for Artemis II Moon Mission Launch',
    summary: 'NASA’s Artemis II mission is set to take astronauts around the Moon, marking a major step in lunar exploration.',
    timeAgo: '4h ago',
    imageUrl: 'https://www.nasa.gov/sites/default/files/thumbnails/image/artemis-ii.jpg',
    content: 'NASA is gearing up for the Artemis II mission, which will carry astronauts around the Moon for the first time since the Apollo era. The mission aims to test new spacecraft systems and gather data for future lunar landings.'
  },
  {
    id: '7',
    title: 'AI Breakthrough Promises Faster Drug Discovery',
    summary: 'Researchers announce a new AI model that can predict molecular interactions at unprecedented speed.',
    timeAgo: '6h ago',
    imageUrl: 'https://techcrunch.com/images/ai-drug-discovery.jpg',
    content: 'A new artificial intelligence model has been developed that can accelerate drug discovery by predicting molecular interactions faster than traditional methods. Experts say this could drastically reduce the time it takes to bring new medications to market.'
  },
  // Add more news items as needed
];

const NewsScreen = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  
  // Add pull-to-refresh functionality
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate network request
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsCard}
      onPress={() => navigation.navigate('screens/NewsDetailScreen', { newsItem: JSON.stringify(item) })}
      activeOpacity={0.8}
    >
      {item.imageUrl && (
        <Image 
          source={{ uri: item.imageUrl }} 
          style={styles.newsImage}
          resizeMode="stretch"
        />
      )}
      <View style={[styles.newsContent, !item.imageUrl && styles.newsContentFull]}>
        <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.newsSummary} numberOfLines={3}>{item.summary}</Text>
        <Text style={styles.newsTime}>{item.timeAgo}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.openDrawer()}
          style={styles.headerButton}
        >
          <Ionicons name="menu" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Market News</Text>
        <View style={styles.headerButton}>
          <Ionicons name="search" size={24} color="#fff" />
        </View>
      </View>
      
      <FlatList
        data={mockNews}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#8E8E93"
            colors={['#8E8E93']}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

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
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'System',
  },
  headerRight: {
    width: 40,
  },
  listContent: {
    padding: 12,
    paddingBottom: 24,
  },
  newsCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    minHeight: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  newsImage: {
    width: 150,
    height: '100%',
    backgroundColor: '#2C2C2E',
  },
  newsContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  newsContentFull: {
    padding: 16,
  },
  newsTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    lineHeight: 22,
    fontFamily: 'System',
  },
  newsSummary: {
    color: '#8E8E93',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
    fontFamily: 'System',
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  newsTime: {
    color: '#636366',
    fontSize: 12,
    fontFamily: 'System',
  },
});

export default NewsScreen;