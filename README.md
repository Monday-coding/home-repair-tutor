# 家居維修教學 App

一個幫助用戶學習家居維修技能的移動應用，提供圖文教程、分類瀏覽、收藏等功能。

## 功能特性

- 🔍 **搜索功能**: 關鍵詞搜索教程
- 📂 **分類瀏覽**: 按類別瀏覽（電器、水電、木工、油漆、清潔、日常小修）
- ❤️ **收藏功能**: 收藏喜歡的教程
- ⭐ **評分系統**: 點贊和瀏覽量統計
- 📝 **詳細教程**: 逐步圖文教學
- 🌍 **跨平台**: iOS 和 Android

## 技術棧

### 前端
- React Native (Expo)
- TypeScript
- React Navigation

### 後端
- Firebase (Firestore, Authentication, Storage)

## 快速開始

### 安裝依賴

```bash
npm install
```

### 配置 Firebase

1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 創建新項目
3. 啟用以下服務:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage
4. 獲取配置信息
5. 將配置填入 `src/services/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

### 運行應用

```bash
# 開發模式
npm start

# 在模擬器運行
npm run ios      # iOS (需要 macOS)
npm run android  # Android

# Web 版本
npm run web
```

## 項目結構

```
home-repair-tutor/
├── src/
│   ├── components/     # React 組件
│   │   └── TutorialCard.tsx
│   ├── constants/      # 常量定義
│   │   └── categories.ts
│   ├── navigation/     # 導航配置
│   │   └── AppNavigator.tsx
│   ├── screens/        # 頁面組件
│   │   ├── HomeScreen.tsx
│   │   ├── TutorialDetailScreen.tsx
│   │   └── FavoritesScreen.tsx
│   ├── services/       # Firebase 和 API 服務
│   │   ├── firebase.ts
│   │   ├── tutorialService.ts
│   │   └── userService.ts
│   ├── types/          # TypeScript 類型定義
│   │   └── index.ts
│   └── utils/          # 工具函數
├── assets/             # 靜態資源
├── App.tsx            # 應用入口
├── package.json
└── README.md
```

## 數據模型

### Tutorial (教程)

```typescript
{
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
```

### Step (步驟)

```typescript
{
  id: string;
  title: string;
  description: string;
  image?: string;
  order: number;
}
```

### User (用戶)

```typescript
{
  id: string;
  email: string;
  displayName?: string;
  avatar?: string;
  favorites: string[];
  createdAt: number;
}
```

## Firebase Firestore 規則示例

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tutorials/{tutorialId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 未來功能

- [ ] 用戶登入/註冊
- [ ] 用戶投稿功能
- [ ] 管理員後台
- [ ] 評論功能
- [ ] 離線下載
- [ ] 分享功能
- [ ] 推送通知
- [ ] 社交媒體登入

## 貢獻

歡迎提交 Issue 和 Pull Request！

## 許可證

MIT License
