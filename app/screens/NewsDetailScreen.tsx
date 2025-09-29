import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Share, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const NewsDetailScreen = () => {
  const navigation = useNavigation();
  const { newsItem } = useLocalSearchParams<{ newsItem: string }>();
  
  const article = newsItem ? JSON.parse(newsItem) : {
    id: '',
    title: 'Article not found',
    summary: 'The requested article could not be loaded.',
    timeAgo: '',
    content: 'Please try again later or check your internet connection.',
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n\n${article.summary}`,
        title: article.title,
      });
    } catch (error) {
      console.error('Error sharing article:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Article</Text>
        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Ionicons name="share-social-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {article.imageUrl && (
          <Image 
            source={{ uri: article.imageUrl }} 
            style={styles.articleImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.articleContent}>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.time}>{article.timeAgo}</Text>
          <Text style={styles.contentText}>{article.content}</Text>
        </View>
      </ScrollView>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
      backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E1E',
    paddingTop: (StatusBar.currentHeight || 0) + 10,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'System',
    fontWeight: '600',
  },
  shareButton: {
    padding: 8,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#000000',
  },
  articleImage: {
    width: '100%',
    height: 240,
    backgroundColor: '#1E1E1E',
  },
  articleContent: {
    padding: 20,
    backgroundColor: '#000000',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    lineHeight: 32,
    fontFamily: 'System',
  },
  time: {
    color: '#8E8E93',
    fontSize: 14,
    marginBottom: 20,
    fontFamily: 'System',
  },
  contentText: {
    color: '#E5E5EA',
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'System',
    marginBottom: 8,
  },
});

export default NewsDetailScreen;