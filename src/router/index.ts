import HomePage from '@/pages/HomePage.svelte';
import PostPage from '@/pages/PostPage.svelte';
import DetailPage from '@/pages/DetailPage.svelte';
import ProfilePage from '@/pages/ProfilePage.svelte';
import TopicPage from '@/pages/TopicPage.svelte';
import TopicDetailPage from '@/pages/TopicDetailPage.svelte';
import CollectionsPage from '@/pages/CollectionsPage.svelte';
import MessagePage from '@/pages/MessagePage.svelte';
import NotFoundPage from '@/pages/NotFoundPage.svelte';

export interface RouteConfig {
  path: string;
  component: any;
  name: string;
  requiresAuth?: boolean;
}

export const routes: RouteConfig[] = [
  { path: '/', component: HomePage, name: '首页' },
  { path: '/post', component: PostPage, name: '发布动态', requiresAuth: true },
  { path: '/post/:id', component: DetailPage, name: '动态详情' },
  { path: '/profile/:id', component: ProfilePage, name: '个人主页' },
  { path: '/profile/:id/collections', component: CollectionsPage, name: '我的收藏', requiresAuth: true },
  { path: '/topic', component: TopicPage, name: '话题' },
  { path: '/topic/:id', component: TopicDetailPage, name: '话题详情' },
  { path: '/message', component: MessagePage, name: '消息通知', requiresAuth: true },
  { path: '*', component: NotFoundPage, name: '页面不存在' },
];
