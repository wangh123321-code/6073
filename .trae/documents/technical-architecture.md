## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层 (Svelte + TypeScript)"
        A["页面层 (Pages)"] --> B["组件层 (Components)"]
        B --> C["状态管理层 (Stores)"]
        C --> D["API请求层 (Services)"]
        D --> E["Mock数据层 (Mocks)"]
    end
    
    subgraph "基础设施"
        F["路由 (Svelte Router)"]
        G["样式 (Tailwind CSS)"]
        H["工具函数 (Utils)"]
        I["类型定义 (Types)"]
    end
    
    subgraph "部署环境"
        J["Docker Compose"] --> K["Node.js 开发服务器"]
    end
    
    A --> F
    B --> G
    D --> I
    H --> I
```

## 2. 技术选型

### 2.1 核心技术栈

| 类别 | 技术选型 | 版本 | 说明 |
|------|----------|------|------|
| 前端框架 | Svelte | ^4.0.0 | 编译型框架，体积小、运行快，适合内容流应用 |
| 开发语言 | TypeScript | ^5.0.0 | 类型安全，提升代码可维护性 |
| 构建工具 | Vite | ^5.0.0 | 极速开发体验，热更新快 |
| 路由 | svelte-routing | ^2.0.0 | 轻量级路由方案 |
| 样式方案 | Tailwind CSS | ^3.4.0 | 原子化CSS，快速构建UI |
| 状态管理 | Svelte Stores | 内置 | Svelte原生响应式状态管理 |
| HTTP客户端 | axios | ^1.6.0 | 灵活的请求拦截器，方便后续切换真实API |
| 图标库 | lucide-svelte | ^0.294.0 | 圆润线条图标，符合设计风格 |
| 图片处理 | canvas | 原生 | 实现图片裁剪和滤镜效果 |
| 虚拟滚动 | svelte-virtual-scroll | ^1.0.0 | 高性能虚拟滚动组件 |

### 2.2 项目初始化

使用 Vite + Svelte + TypeScript 模板初始化项目：
```bash
npm create vite@latest . -- --template svelte-ts
```

## 3. 目录结构

```
src/
├── assets/              # 静态资源（图片、字体等）
│   └── images/          # 猫咪示例图片
├── components/          # 可复用组件
│   ├── common/          # 通用组件（按钮、卡片、模态框等）
│   ├── feed/            # 内容流相关组件
│   ├── post/            # 发布动态相关组件
│   ├── comment/         # 评论区相关组件
│   └── user/            # 用户相关组件
├── pages/               # 页面组件
│   ├── HomePage.svelte  # 首页
│   ├── PostPage.svelte  # 发布动态页
│   ├── DetailPage.svelte # 动态详情页
│   ├── ProfilePage.svelte # 个人主页
│   └── TopicPage.svelte # 话题页
├── stores/              # Svelte Stores 状态管理
│   ├── user.ts          # 用户状态
│   ├── feed.ts          # 内容流状态
│   └── ui.ts            # UI交互状态
├── services/            # API请求层
│   ├── request.ts       # axios实例封装（拦截器配置）
│   ├── feed.ts          # 内容流相关API
│   ├── user.ts          # 用户相关API
│   ├── comment.ts       # 评论相关API
│   └── post.ts          # 发布相关API
├── mocks/               # Mock数据层
│   ├── data/            # Mock数据
│   │   ├── users.ts     # 用户数据
│   │   ├── posts.ts     # 动态数据
│   │   ├── comments.ts  # 评论数据
│   │   └── topics.ts    # 话题数据
│   └── handlers.ts      # Mock请求处理器
├── types/               # TypeScript类型定义
│   ├── user.ts          # 用户类型
│   ├── post.ts          # 动态类型
│   ├── comment.ts       # 评论类型
│   └── topic.ts         # 话题类型
├── utils/               # 工具函数
│   ├── image.ts         # 图片处理工具（裁剪、滤镜）
│   ├── format.ts        # 格式化工具（时间、数字）
│   └── animation.ts     # 动画工具函数
├── router/              # 路由配置
│   └── index.ts         # 路由定义
├── App.svelte           # 根组件
├── main.ts              # 入口文件
└── app.css              # 全局样式（含Tailwind指令）
```

## 4. 路由定义

| 路由路径 | 页面名称 | 说明 |
|----------|----------|------|
| `/` | 首页 | 内容流展示，支持关注/推荐切换 |
| `/post` | 发布动态页 | 图片/视频上传、编辑、发布 |
| `/post/:id` | 动态详情页 | 查看单条动态完整内容和评论 |
| `/profile/:id` | 个人主页 | 用户信息、猫咪档案、动态合集 |
| `/profile/:id/collections` | 收藏夹 | 用户收藏的动态列表 |
| `/topic` | 话题列表页 | 热门话题、话题搜索 |
| `/topic/:id` | 话题详情页 | 话题下的动态聚合 |
| `/message` | 消息通知页 | 点赞、评论、关注通知 |

## 5. API 定义

### 5.1 请求层封装设计

所有API请求通过 `services/request.ts` 统一封装，支持：
- 请求/响应拦截器
- 统一错误处理
- Mock/真实API切换（通过环境变量控制）
- 取消重复请求
- 请求重试机制

```typescript
// services/request.ts
import axios from 'axios';

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use((config) => {
  // 模拟延迟，开发环境使用
  if (import.meta.env.VITE_USE_MOCK === 'true') {
    return new Promise((resolve) => {
      setTimeout(() => resolve(config), 300 + Math.random() * 500);
    });
  }
  return config;
});

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return response.data;
    }
    return response.data.data;
  },
  (error) => Promise.reject(error)
);

export default request;
```

### 5.2 API 接口定义

```typescript
// types/post.ts
export interface CatTag {
  name: string;        // 猫咪昵称
  breed: string;       // 品种
  age: number;         // 年龄（月）
  avatar?: string;     // 头像
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images: string[];
  catTags: CatTag[];
  topics: string[];
  visibility: 'public' | 'friends' | 'private';
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isCollected: boolean;
  createdAt: string;
}

// services/feed.ts
export const getFeedList = (params: {
  page: number;
  pageSize: number;
  type: 'follow' | 'recommend';
}) => request.get<Post[]>('/feed/list', { params });

export const likePost = (postId: string) => 
  request.post(`/feed/${postId}/like`);

export const collectPost = (postId: string) => 
  request.post(`/feed/${postId}/collect`);
```

## 6. 数据模型

### 6.1 ER图

```mermaid
erDiagram
    USER ||--o{ POST : publishes
    USER ||--o{ COMMENT : writes
    USER ||--o{ LIKE : gives
    USER ||--o{ COLLECTION : creates
    USER ||--o{ FOLLOW : follows
    POST ||--o{ COMMENT : has
    POST ||--o{ LIKE : receives
    POST ||--o{ COLLECTION : is_collected_in
    POST ||--o{ POST_TOPIC : tagged_with
    TOPIC ||--o{ POST_TOPIC : includes
    POST ||--o{ CAT_TAG : has
    
    USER {
        string id PK
        string username
        string avatar
        string bio
        int followersCount
        int followingCount
        boolean isVerified
        datetime createdAt
    }
    
    POST {
        string id PK
        string userId FK
        string content
        string[] images
        string visibility
        int likes
        int comments
        int shares
        datetime createdAt
    }
    
    CAT_TAG {
        string id PK
        string postId FK
        string name
        string breed
        int age
        string avatar
    }
    
    COMMENT {
        string id PK
        string postId FK
        string userId FK
        string parentId FK
        string content
        string[] images
        int likes
        datetime createdAt
    }
    
    TOPIC {
        string id PK
        string name
        string description
        string cover
        int postsCount
        int followersCount
    }
    
    LIKE {
        string id PK
        string userId FK
        string targetId
        string targetType
        datetime createdAt
    }
    
    COLLECTION {
        string id PK
        string userId FK
        string name
        string description
        datetime createdAt
    }
    
    FOLLOW {
        string id PK
        string followerId FK
        string followingId FK
        datetime createdAt
    }
```

### 6.2 Mock数据规划

- 生成50+用户数据，包含头像、昵称、个人简介
- 生成200+动态数据，包含多图、猫咪标签、话题标签
- 生成500+评论数据，包含盖楼回复结构
- 生成20+话题数据，包含热门话题分类
- 所有图片使用猫咪相关的示例图片

## 7. 核心技术实现方案

### 7.1 虚拟滚动实现

使用 `svelte-virtual-scroll` 或自定义实现：
- 计算可见区域高度，只渲染可视范围内的动态卡片
- 动态卡片使用固定预估高度，滚动时动态调整
- 图片懒加载，进入视口才加载
- 上拉加载更多，下拉刷新

### 7.2 图片裁剪与滤镜

使用 Canvas API 实现：
- 裁剪：可拖拽裁剪框，支持固定比例和自由裁剪
- 滤镜：预设10种滤镜效果（暖调、冷调、复古、黑白、柔和等）
- 预览：实时预览处理效果

### 7.3 点赞动画

使用 CSS 动画 + Svelte 过渡：
- 爱心图标缩放弹跳动画
- 数字滚动递增效果
- 点赞成功时的粒子特效

### 7.4 评论盖楼

递归组件实现嵌套评论：
- 每条评论可回复，形成层级结构
- 超过3层时折叠，点击展开查看全部
- 楼中楼显示@用户

## 8. Docker 配置

### 8.1 Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
```

### 8.2 docker-compose.yml

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - VITE_USE_MOCK=true
      - VITE_API_BASE_URL=/api
```
