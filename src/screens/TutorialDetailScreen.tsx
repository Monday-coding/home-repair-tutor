import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { getTutorialById, incrementViews, toggleLike } from '../services/tutorialService';
import { getCurrentUser } from '../services/userService';
import { Tutorial, Step } from '../types';

const TutorialDetailScreen = ({ route, navigation }: any) => {
  const { tutorialId } = route.params;
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadTutorial();
  }, [tutorialId]);

  const loadTutorial = async () => {
    try {
      setLoading(true);
      const data = await getTutorialById(tutorialId);
      if (data) {
        setTutorial(data);
        await incrementViews(tutorialId);

        const user = getCurrentUser();
        if (user) {
          const { getUserProfile } = await import('../services/userService');
          const userProfile = await getUserProfile(user.uid);
          if (userProfile) {
            setIsFavorite(userProfile.favorites?.includes(tutorialId) || false);
          }
        }
      }
    } catch (error) {
      console.error('加載教程詳情失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    const user = getCurrentUser();
    if (!user) {
      alert('請先登入');
      return;
    }

    try {
      const newIsLiked = await toggleLike(tutorialId, user.uid, isFavorite ? [tutorialId] : []);
      setIsLiked(newIsLiked);

      const { addToFavorites, removeFromFavorites } = await import('../services/userService');
      if (newIsLiked) {
        await addToFavorites(user.uid, tutorialId);
        setIsFavorite(true);
      } else {
        await removeFromFavorites(user.uid, tutorialId);
        setIsFavorite(false);
      }
    } catch (error) {
      console.error('點贊失敗:', error);
    }
  };

  const handleShare = () => {
    if (tutorial) {
      alert(`分享: ${tutorial.title}`);
      // TODO: 實現分享功能
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '#4CAF50';
      case 'intermediate':
        return '#FF9800';
      case 'advanced':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '初學者';
      case 'intermediate':
        return '進階';
      case 'advanced':
        return '高級';
      default:
        return '未知';
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
        </View>
      </SafeAreaView>
    );
  }

  if (!tutorial) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>教程不存在</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* 封面圖 */}
        {tutorial.images && tutorial.images.length > 0 && (
          <Image
            source={{ uri: tutorial.images[0] }}
            style={styles.coverImage}
          />
        )}

        <View style={styles.content}>
          {/* 標題和操作按鈕 */}
          <View style={styles.headerSection}>
            <View style={styles.headerText}>
              <Text style={styles.title}>{tutorial.title}</Text>
              <View style={styles.metaRow}>
                <Text style={[
                  styles.difficulty,
                  { backgroundColor: getDifficultyColor(tutorial.difficulty) },
                ]}>
                  {getDifficultyText(tutorial.difficulty)}
                </Text>
              </View>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.actionButton, isFavorite && styles.actionButtonActive]}
                onPress={handleLike}
              >
                <Text style={styles.actionButtonText}>
                  {isFavorite ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleShare}
              >
                <Text style={styles.actionButtonText}>📤</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 描述 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>簡介</Text>
            <Text style={styles.description}>{tutorial.description}</Text>
          </View>

          {/* 統計信息 */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{tutorial.views || 0}</Text>
              <Text style={styles.statLabel}>瀏覽</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{tutorial.likes || 0}</Text>
              <Text style={styles.statLabel}>喜歡</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{tutorial.steps?.length || 0}</Text>
              <Text style={styles.statLabel}>步驟</Text>
            </View>
          </View>

          {/* 步驟 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>步驟</Text>
            {tutorial.steps && tutorial.steps.length > 0 ? (
              tutorial.steps
                .sort((a, b) => a.order - b.order)
                .map((step, index) => (
                  <View key={step.id} style={styles.stepCard}>
                    <View style={styles.stepHeader}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.stepTitle}>{step.title}</Text>
                    </View>
                    {step.image && (
                      <Image source={{ uri: step.image }} style={styles.stepImage} />
                    )}
                    <Text style={styles.stepDescription}>{step.description}</Text>
                  </View>
                ))
            ) : (
              <Text style={styles.emptyText}>暫無步驟</Text>
            )}
          </View>

          {/* 圖片庫 */}
          {tutorial.images && tutorial.images.length > 1 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>更多圖片</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.imageGallery}
              >
                {tutorial.images.slice(1).map((image, index) => (
                  <Image
                    key={index}
                    source={{ uri: image }}
                    style={styles.galleryImage}
                  />
                ))}
              </ScrollView>
            </View>
          )}

          {/* 作者信息 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>作者</Text>
            <Text style={styles.authorText}>{tutorial.author || '匿名'}</Text>
            <Text style={styles.dateText}>
              更新時間: {new Date(tutorial.updatedAt).toLocaleDateString('zh-HK')}
            </Text>
          </View>
        </View>
      </ScrollView>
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
  },
  scrollView: {
    flex: 1,
  },
  coverImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  headerSection: {
    marginBottom: 16,
  },
  headerText: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  difficulty: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonActive: {
    backgroundColor: '#FFE5E5',
  },
  actionButtonText: {
    fontSize: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
  },
  stepCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  stepImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
    resizeMode: 'cover',
  },
  stepDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666',
  },
  imageGallery: {
    gap: 12,
  },
  galleryImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  authorText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: '#999',
  },
  errorText: {
    fontSize: 16,
    color: '#F44336',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    padding: 16,
  },
});

export default TutorialDetailScreen;
