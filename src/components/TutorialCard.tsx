import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Tutorial } from '../types';

interface TutorialCardProps {
  tutorial: Tutorial;
  onPress: () => void;
}

const TutorialCard: React.FC<TutorialCardProps> = ({ tutorial, onPress }) => {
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

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {tutorial.images && tutorial.images.length > 0 && (
        <Image
          source={{ uri: tutorial.images[0] }}
          style={styles.image}
        />
      )}
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {tutorial.title}
          </Text>
          <Text
            style={[
              styles.difficulty,
              { backgroundColor: getDifficultyColor(tutorial.difficulty) },
            ]}
          >
            {getDifficultyText(tutorial.difficulty)}
          </Text>
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {tutorial.description}
        </Text>
        <View style={styles.footer}>
          <View style={styles.metaItem}>
            <Text style={styles.metaText}>👁️ {tutorial.views || 0}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaText}>❤️ {tutorial.likes || 0}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaText}>
              📝 {tutorial.steps?.length || 0} 步驟
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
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
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  content: {
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  difficulty: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  metaItem: {
    marginLeft: 12,
  },
  metaText: {
    fontSize: 12,
    color: '#999',
  },
});

export default TutorialCard;
