import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');

interface NewsCardProps {
  title: string;
  source: string;
  timeAgo: string;
  onPress?: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  title,
  source,
  timeAgo,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.sourceContainer}>
            <View style={styles.sourceDot} />
            <Text style={styles.source}>{source}</Text>
            <Text style={styles.timeAgo}>• {timeAgo}</Text>
          </View>
          <Text style={styles.title} numberOfLines={3} ellipsizeMode="tail">
            {title}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const CARD_WIDTH = width * 0.8;

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginRight: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  content: {
    padding: 16,
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sourceDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: 6,
  },
  source: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginRight: 6,
  },
  timeAgo: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  title: {
    color: colors.onBackground,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
});
