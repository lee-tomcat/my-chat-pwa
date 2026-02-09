# My Chat PWA

这是一个基于 Firebase 的即时通讯 PWA（渐进式网页应用），可以在 iPhone 上像原生 App 一样使用。

## 功能
- 用户注册/登录
- 实时聊天消息
- 可添加到主屏幕作为独立应用

## 技术栈
- **前端**：HTML, CSS, JavaScript
- **后端**：Firebase Authentication + Firestore
- **托管**：Vercel（国内可访问）

## 快速开始

### 第一步：创建 Firebase 项目

1. 访问 [Firebase Console](https://console.firebase.google.com/)
2. 创建新项目（如 `my-chat-pwa`）
3. 添加 Web 应用，获取 `firebaseConfig` 对象
4. 启用 Authentication（电子邮件/密码）
5. 创建 Firestore 数据库（测试模式）

### 第二步：克隆仓库并替换 Firebase 配置

将 Firebase 控制台生成的 `firebaseConfig` 替换到 `app.js` 中：

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};