import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { User } from '../types';

const USERS_COLLECTION = 'users';

// 獲取當前用戶
export const getCurrentUser = () => {
  return auth.currentUser;
};

// 獲取用戶資料
export const getUserProfile = async (userId: string): Promise<User | null> => {
  try {
    const docRef = doc(db, USERS_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data() as User;
    }
    return null;
  } catch (error) {
    console.error('獲取用戶資料失敗:', error);
    throw error;
  }
};

// 創建或更新用戶資料
export const createOrUpdateUser = async (
  userId: string,
  userData: Partial<User>
): Promise<void> => {
  try {
    const docRef = doc(db, USERS_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      await updateDoc(docRef, userData);
    } else {
      await setDoc(docRef, {
        id: userId,
        favorites: [],
        createdAt: Date.now(),
        ...userData,
      });
    }
  } catch (error) {
    console.error('創建或更新用戶資料失敗:', error);
    throw error;
  }
};

// 添加收藏
export const addToFavorites = async (
  userId: string,
  tutorialId: string
): Promise<void> => {
  try {
    const docRef = doc(db, USERS_COLLECTION, userId);
    await updateDoc(docRef, {
      favorites: arrayUnion(tutorialId),
    });
  } catch (error) {
    console.error('添加收藏失敗:', error);
    throw error;
  }
};

// 移除收藏
export const removeFromFavorites = async (
  userId: string,
  tutorialId: string
): Promise<void> => {
  try {
    const docRef = doc(db, USERS_COLLECTION, userId);
    await updateDoc(docRef, {
      favorites: arrayRemove(tutorialId),
    });
  } catch (error) {
    console.error('移除收藏失敗:', error);
    throw error;
  }
};

// 獲取用戶收藏列表
export const getUserFavorites = async (userId: string): Promise<string[]> => {
  try {
    const docRef = doc(db, USERS_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const userData = docSnap.data() as User;
      return userData.favorites || [];
    }
    return [];
  } catch (error) {
    console.error('獲取收藏列表失敗:', error);
    throw error;
  }
};
