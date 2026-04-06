import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { getCurrentUser, getUserFavorites } from '../services/userService';
import { getTutorialById } from '../services/tutorialService';
import { Tutorial } from '../types';

const FavoritesScreen = ({ navigation }: any) => {
  const [favorites, setFavorites] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const user = getCurrentUser();
      if (!user) {
        alert('請先登入');
        return;
      }

      const favoriteIds = await getUserFavorites(user.uid);
      const tutorials: Tutorial[] = [];

      for (const id of favoriteIds) {
        const tutorial = await getTutorialById(id);
        if (tutorial) {
          tutorials.push(tutorial);
        }
      }

      setFavorites(tutorials);
    } catch (error) {
      console.error('加載收藏失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderTutorial = ({ item }: { item: Tutorial }) => (
    <TouchableOpacity
      style={styles.tutorialCard}
      onPress={() => navigation.navigate('TutorialDetail', { tutorialId: item.id })}
    >
      {item.images && item.images.length > 0 && (
        <Image
          source={{ uri: item.images[0] }}
          style={styles.tutorialImage}
        />
      )}
      <View style={styles.tutorialContent}>
        <Text style={styles.tutorialTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.tutorialDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.tutorialMeta}>
          <Text style={styles.tutorialMetaText}>
            👁️ {item.views || 0}
          </Text>
          <Text style={styles.tutorialMetaText}>
            ❤️ {item.likes || 0}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>我的收藏</Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyIcon}>💔</Text>
          <Text style={styles.emptyText}>還沒有收藏任何教程</Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.emptyButtonText}>去瀏覽教程</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderTutorial}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 16,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  list: {
    padding: 12,
  },
  tutorialCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tutorialImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  tutorialContent: {
    padding: 12,
  },
  tutorialTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  tutorialDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  tutorialMeta: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  tutorialMetaText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 12,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  emptyButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default FavoritesScreen;
