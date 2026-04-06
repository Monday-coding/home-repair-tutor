# Firebase 配置指南

這份指南將幫助你設置 Firebase 作為家居維修教學 App 的後端。

## 第一步：創建 Firebase 項目

1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 點擊「Add project」或「創建項目」
3. 輸入項目名稱（例如：`home-repair-tutor`）
4. 選擇或創建 Google Analytics 帳戶（可選）
5. 點擊「Create project」等待創建完成

## 第二步：啟用 Authentication

1. 在 Firebase Console 左側菜單選擇「Authentication」
2. 點擊「Get Started」
3. 選擇「Sign-in method」標籤
4. 啟用「Email/Password」
5. 點擊「Save」

## 第三步：設置 Firestore Database

1. 在 Firebase Console 左側菜單選擇「Firestore Database」
2. 點擊「Create database」
3. 選擇數據庫位置（建議選擇最近的區域）
4. 選擇「Start in test mode」
5. 點擊「Enable」

## 第四步：設置 Storage

1. 在 Firebase Console 左側菜單選擇「Storage」
2. 點擊「Get Started」
3. 選擇「Start in test mode」
4. 設置安全規則（見下方）
5. 點擊「Enable」

## 第五步：獲取配置信息

1. 點擊項目設置圖標（⚙️）
2. 選擇「General」標籤
3. 向下滾動到「Your apps」部分
4. 點擊「Web」圖標（</>）
5. 註冊應用（可以使用任何名稱）
6. 復制配置信息

## 第六步：更新應用配置

打開 `src/services/firebase.ts`，將配置替換為你的 Firebase 配置：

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

## Firestore 安全規則

在 Firebase Console 的 Firestore 頁面，點擊「Rules」標籤，設置以下規則：

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 教程數據庫 - 所有人可讀，認證用戶可寫
    match /tutorials/{tutorialId} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // 用戶數據庫 - 只能訪問自己的數據
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Storage 安全規則

在 Firebase Console 的 Storage 頁面，點擊「Rules」標籤，設置以下規則：

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /tutorials/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /avatars/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 測試配置

完成以上步驟後，運行應用：

```bash
npm start
```

如果配置正確，應用應該能夠連接到 Firebase 並讀取數據。

## 添加示例數據

為了測試應用，你可以在 Firestore 中添加一些示例教程數據。

### 在 `tutorials` 集合中添加文檔：

```json
{
  "title": "如何修補漏水龍頭",
  "description": "學習如何快速修補家中的漏水龍頭，節約用水和費用。",
  "category": "plumbing",
  "difficulty": "beginner",
  "images": ["https://example.com/leaky-faucet.jpg"],
  "steps": [
    {
      "id": "step1",
      "title": "關閉水源",
      "description": "找到龍頭下方的水閥，順時針轉動直到關閉。",
      "order": 1
    },
    {
      "id": "step2",
      "title": "拆卸龍頭把手",
      "description": "用螺絲刀卸下龍頭把手的螺絲，小心取下把手。",
      "order": 2
    }
  ],
  "author": "Admin",
  "createdAt": 1234567890000,
  "updatedAt": 1234567890000,
  "likes": 0,
  "views": 0
}
```

## 故障排除

### 問題：無法連接到 Firebase

**解決方案：**
- 檢查 Firebase 配置是否正確
- 確認 Firestore 和 Authentication 已啟用
- 查看控制台錯誤信息

### 問題：權限被拒絕

**解決方案：**
- 檢查 Firestore 和 Storage 規則
- 確認用戶已登入
- 驗證 `request.auth.uid` 是否正確

### 問題：無法上傳圖片

**解決方案：**
- 確認 Storage 已啟用
- 檢查 Storage 規則
- 驗證圖片大小是否超限

## 下一步

- [ ] 設置用戶登入/註冊功能
- [ ] 實現圖片上傳功能
- [ ] 添加管理員後台
- [ ] 實現評論系統
- [ ] 添加推送通知

## 相關鏈接

- [Firebase 文檔](https://firebase.google.com/docs)
- [React Native Firebase](https://rnfirebase.io/)
- [Expo 與 Firebase](https://docs.expo.dev/guides/using-firebase/)
