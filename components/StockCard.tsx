import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  onPress?: () => void;
}

export const StockCard: React.FC<StockCardProps> = ({
  symbol,
  name,
  price,
  change,
  changePercent,
  onPress,
}) => {
  const isPositive = change >= 0;
  
  return (
    <TouchableOpacity 
      onPress={onPress} 
      activeOpacity={0.8}
      style={styles.container}
    >
      <View style={styles.leftSection}>
        <View style={styles.symbolContainer}>
          <Text style={styles.symbol}>{symbol}</Text>
          <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
            {name}
          </Text>
        </View>
        
        <View style={styles.rightSection}>
          <Text style={styles.price}>${price.toFixed(2)}</Text>
          <View style={[styles.changeContainer, { 
            backgroundColor: isPositive ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)' 
          }]}>
            <Text style={[
              styles.changeText,
              { color: isPositive ? colors.success : colors.error }
            ]}>
              {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
            </Text>
          </View>
        </View>
      </View>
      
      {/* Placeholder for chart */}
      <View style={styles.chartPlaceholder}>
        <View style={[styles.chartLine, { width: '100%', height: 30 }]} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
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
  leftSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  symbolContainer: {
    flex: 1,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  symbol: {
    color: colors.onBackground,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  name: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  price: {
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
  chartPlaceholder: {
    height: 40,
    justifyContent: 'center',
  },
  chartLine: {
    height: 2,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
});
