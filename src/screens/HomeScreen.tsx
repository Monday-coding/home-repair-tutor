import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  TextInput,
} from 'react-native';
import { CATEGORIES } from '../constants/categories';
import { getAllTutorials } from '../services/tutorialService';
import { Tutorial } from '../types';

const HomeScreen = ({ navigation }: any) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTutorials();
  }, []);

  const loadTutorials = async () => {
    try {
      setLoading(true);
      const data = await getAllTutorials();
      setTutorials(data);
    } catch (error) {
      console.error('加載教程失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = async (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
      loadTutorials();
    } else {
      setSelectedCategory(categoryId);
      try {
        setLoading(true);
        const { getTutorialsByCategory } = await import('../services/tutorialService');
        const data = await getTutorialsByCategory(categoryId);
        setTutorials(data);
      } catch (error) {
        console.error('加載分類教程失敗:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSearch = async () => {
    if (!searchText.trim()) {
      loadTutorials();
      return;
    }
    try {
      setLoading(true);
      const { searchTutorials } = await import('../services/tutorialService');
      const data = await searchTutorials(searchText);
      setTutorials(data);
    } catch (error) {
      console.error('搜索教程失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.id && styles.categoryItemActive,
      ]}
      onPress={() => handleCategoryPress(item.id)}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={[
        styles.categoryName,
        selectedCategory === item.id && styles.categoryNameActive,
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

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
        <Text style={styles.tutorialDescription} numberOfLines={3}>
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>家居維修教學</Text>
      </View>

      {/* 搜索框 */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="搜索教程..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>搜索</Text>
        </TouchableOpacity>
      </View>

      {/* 分類列表 */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={CATEGORIES}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* 教程列表 */}
      <View style={styles.tutorialsContainer}>
        {loading ? (
          <Text style={styles.loadingText}>加載中...</Text>
        ) : tutorials.length === 0 ? (
          <Text style={styles.emptyText}>暫無教程</Text>
        ) : (
          <FlatList
            data={tutorials}
            renderItem={renderTutorial}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.tutorialsList}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
  searchContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#ffffff',
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  searchButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
    backgroundColor: '#2196F3',
    borderRadius: 8,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  categoriesContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoriesList: {
    paddingHorizontal: 12,
  },
  categoryItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  categoryItemActive: {
    backgroundColor: '#2196F3',
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 12,
    color: '#333',
  },
  categoryNameActive: {
    color: '#ffffff',
  },
  tutorialsContainer: {
    flex: 1,
    padding: 12,
  },
  tutorialsList: {
    paddingBottom: 16,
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
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 20,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 20,
  },
});

export default HomeScreen;
