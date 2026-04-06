import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Tutorial, Step } from '../types';

const TUTORIALS_COLLECTION = 'tutorials';
const STEPS_COLLECTION = 'steps';

// 獲取所有教程
export const getAllTutorials = async (): Promise<Tutorial[]> => {
  try {
    const q = query(
      collection(db, TUTORIALS_COLLECTION),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Tutorial[];
  } catch (error) {
    console.error('獲取教程失敗:', error);
    throw error;
  }
};

// 根據分類獲取教程
export const getTutorialsByCategory = async (
  category: string
): Promise<Tutorial[]> => {
  try {
    const q = query(
      collection(db, TUTORIALS_COLLECTION),
      where('category', '==', category),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Tutorial[];
  } catch (error) {
    console.error('根據分類獲取教程失敗:', error);
    throw error;
  }
};

// 根據關鍵詞搜索教程
export const searchTutorials = async (keyword: string): Promise<Tutorial[]> => {
  try {
    const q = query(
      collection(db, TUTORIALS_COLLECTION),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const allTutorials = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Tutorial[];

    // 客戶端搜索
    return allTutorials.filter(
      (tutorial) =>
        tutorial.title.toLowerCase().includes(keyword.toLowerCase()) ||
        tutorial.description.toLowerCase().includes(keyword.toLowerCase())
    );
  } catch (error) {
    console.error('搜索教程失敗:', error);
    throw error;
  }
};

// 獲取單個教程詳情
export const getTutorialById = async (id: string): Promise<Tutorial | null> => {
  try {
    const docRef = doc(db, TUTORIALS_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Tutorial;
    }
    return null;
  } catch (error) {
    console.error('獲取教程詳情失敗:', error);
    throw error;
  }
};

// 創建新教程
export const createTutorial = async (
  tutorial: Omit<Tutorial, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'views'>
): Promise<Tutorial> => {
  try {
    const now = Timestamp.now();
    const newTutorial = {
      ...tutorial,
      createdAt: now,
      updatedAt: now,
      likes: 0,
      views: 0,
    };

    const docRef = await addDoc(collection(db, TUTORIALS_COLLECTION), newTutorial);
    return {
      id: docRef.id,
      ...newTutorial,
    } as Tutorial;
  } catch (error) {
    console.error('創建教程失敗:', error);
    throw error;
  }
};

// 更新教程
export const updateTutorial = async (
  id: string,
  updates: Partial<Tutorial>
): Promise<void> => {
  try {
    const docRef = doc(db, TUTORIALS_COLLECTION, id);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('更新教程失敗:', error);
    throw error;
  }
};

// 刪除教程
export const deleteTutorial = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, TUTORIALS_COLLECTION, id));
  } catch (error) {
    console.error('刪除教程失敗:', error);
    throw error;
  }
};

// 增加瀏覽量
export const incrementViews = async (id: string): Promise<void> => {
  try {
    const docRef = doc(db, TUTORIALS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const currentViews = docSnap.data().views || 0;
      await updateDoc(docRef, {
        views: currentViews + 1,
      });
    }
  } catch (error) {
    console.error('增加瀏覽量失敗:', error);
    throw error;
  }
};

// 點贊/取消點贊
export const toggleLike = async (
  id: string,
  userId: string,
  userFavorites: string[]
): Promise<boolean> => {
  try {
    const docRef = doc(db, TUTORIALS_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const currentLikes = docSnap.data().likes || 0;
      const isLiked = userFavorites.includes(id);

      if (isLiked) {
        await updateDoc(docRef, {
          likes: Math.max(0, currentLikes - 1),
        });
        return false;
      } else {
        await updateDoc(docRef, {
          likes: currentLikes + 1,
        });
        return true;
      }
    }
    return false;
  } catch (error) {
    console.error('點贊失敗:', error);
    throw error;
  }
};
