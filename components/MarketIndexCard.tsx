import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

interface MarketIndexCardProps {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export const MarketIndexCard: React.FC<MarketIndexCardProps> = ({
  name,
  value,
  change,
  changePercent,
}) => {
  const isPositive = change >= 0;
  const formattedValue = value >= 1000 
    ? `$${(value / 1000).toFixed(1)}K` 
    : `$${value.toFixed(2)}`;
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.surface, colors.surfaceVariant]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.value}>{formattedValue}</Text>
        <View style={[styles.changeContainer, { 
          backgroundColor: isPositive 
            ? 'rgba(0, 230, 118, 0.1)' 
            : 'rgba(255, 82, 82, 0.1)' 
        }]}>
          <Text style={[
            styles.changeText,
            { color: isPositive ? colors.success : colors.error }
          ]}>
            {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 150,
    height: 120,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  gradient: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  name: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
  },
  value: {
    color: colors.onBackground,
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 4,
  },
  changeContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
