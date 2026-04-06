// 數據類型定義

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  images: string[];
  steps: Step[];
  author: string;
  createdAt: number;
  updatedAt: number;
  likes: number;
  views: number;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  image?: string;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  count: number;
}

export interface User {
  id: string;
  email: string;
  displayName?: string;
  avatar?: string;
  favorites: string[];
  createdAt: number;
}
