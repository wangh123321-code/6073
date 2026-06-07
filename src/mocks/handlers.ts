import type { Post, Comment, Topic, User, CreatePostRequest, CreateCommentRequest, PaginatedResponse } from '@/types';
import { mockPosts, getPostById, getFollowedPosts, getRecommendedPosts, getPostsByUser, getPostsByTopic, getLikedPosts, getCollectedPosts } from './data/posts';
import { mockUsers, currentUser } from './data/users';
import { mockTopics, getHotTopics, getTopicsByCategory, mockTopicCategories } from './data/topics';
import { getCommentsByPostId, addComment } from './data/comments';
import { generateId } from '@/utils/format';

interface RequestConfig {
  url: string;
  method: string;
  params?: Record<string, any>;
  data?: any;
}

function paginate<T>(list: T[], page: number, pageSize: number): PaginatedResponse<T> {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    list: list.slice(start, end),
    total: list.length,
    page,
    pageSize,
    hasMore: end < list.length,
  };
}

export async function mockRequest<T>(config: RequestConfig): Promise<T> {
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
  
  const { url, method, params, data } = config;
  
  if (url.startsWith('/feed/list')) {
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 10;
    const type = params?.type || 'recommend';
    
    let posts: Post[];
    if (type === 'follow') {
      posts = getFollowedPosts();
    } else if (type === 'topic' && params?.topicId) {
      const topic = mockTopics.find(t => t.id === params.topicId);
      posts = topic ? getPostsByTopic(topic.name) : [];
    } else if (params?.userId) {
      posts = getPostsByUser(params.userId);
    } else {
      posts = getRecommendedPosts();
    }
    
    const sortedPosts = [...posts].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    return paginate(sortedPosts, page, pageSize) as unknown as T;
  }
  
  if (url.match(/\/feed\/[^/]+$/)) {
    const postId = url.split('/').pop();
    const post = getPostById(postId!);
    if (!post) {
      throw new Error('Post not found');
    }
    return post as unknown as T;
  }
  
  if (url.match(/\/feed\/[^/]+\/like$/)) {
    const postId = url.split('/')[2];
    const post = getPostById(postId);
    if (post) {
      post.isLiked = !post.isLiked;
      post.likes += post.isLiked ? 1 : -1;
    }
    return { success: true } as unknown as T;
  }
  
  if (url.match(/\/feed\/[^/]+\/collect$/)) {
    const postId = url.split('/')[2];
    const post = getPostById(postId);
    if (post) {
      post.isCollected = !post.isCollected;
    }
    return { success: true } as unknown as T;
  }
  
  if (url === '/feed/liked') {
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 10;
    const posts = getLikedPosts();
    return paginate(posts, page, pageSize) as unknown as T;
  }
  
  if (url === '/feed/collected') {
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 10;
    const posts = getCollectedPosts();
    return paginate(posts, page, pageSize) as unknown as T;
  }
  
  if (url === '/post' && method === 'POST') {
    const postData = data as CreatePostRequest;
    const newPost: Post = {
      id: generateId(),
      userId: currentUser.id,
      user: currentUser,
      content: postData.content,
      images: postData.images,
      catTags: postData.catTags.map((tag, idx) => ({ ...tag, id: generateId() })),
      topics: postData.topics,
      visibility: postData.visibility,
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isCollected: false,
      createdAt: new Date().toISOString(),
    };
    mockPosts.unshift(newPost);
    return newPost as unknown as T;
  }
  
  if (url.match(/\/comments\/[^/]+$/)) {
    const postId = url.split('/').pop();
    const comments = getCommentsByPostId(postId!);
    return comments as unknown as T;
  }
  
  if (url === '/comments' && method === 'POST') {
    const commentData = data as CreateCommentRequest;
    const newComment = addComment(
      commentData.postId,
      commentData.content,
      commentData.parentId,
      commentData.replyToUserId
    );
    const post = getPostById(commentData.postId);
    if (post) {
      post.comments += 1;
    }
    return newComment as unknown as T;
  }
  
  if (url.match(/\/comments\/[^/]+\/like$/)) {
    const commentId = url.split('/')[2];
    let found = false;
    Object.values(getCommentsByPostId).forEach(comments => {
      function findAndUpdate(cs: Comment[]): boolean {
        for (const c of cs) {
          if (c.id === commentId) {
            c.isLiked = !c.isLiked;
            c.likes += c.isLiked ? 1 : -1;
            found = true;
            return true;
          }
          if (c.replies && findAndUpdate(c.replies)) {
            return true;
          }
        }
        return false;
      }
      if (!found) findAndUpdate(comments as unknown as Comment[]);
    });
    return { success: true } as unknown as T;
  }
  
  if (url === '/user/me') {
    return currentUser as unknown as T;
  }
  
  if (url.match(/\/user\/[^/]+$/)) {
    const userId = url.split('/').pop();
    const user = userId === currentUser.id 
      ? currentUser 
      : mockUsers.find(u => u.id === userId) || currentUser;
    return user as unknown as T;
  }
  
  if (url.match(/\/user\/[^/]+\/follow$/)) {
    const userId = url.split('/')[2];
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      user.isFollowing = !user.isFollowing;
      user.followersCount += user.isFollowing ? 1 : -1;
      if (user.isFollowing) {
        currentUser.followingCount += 1;
      } else {
        currentUser.followingCount -= 1;
      }
    }
    return { success: true, isFollowing: user?.isFollowing } as unknown as T;
  }
  
  if (url === '/topics') {
    const category = params?.category || 'all';
    const topics = getTopicsByCategory(category);
    return {
      categories: mockTopicCategories,
      list: topics,
    } as unknown as T;
  }
  
  if (url === '/topics/hot') {
    const limit = params?.limit || 10;
    const topics = getHotTopics(limit);
    return topics as unknown as T;
  }
  
  if (url.match(/\/topics\/[^/]+$/)) {
    const topicId = url.split('/').pop();
    const topic = mockTopics.find(t => t.id === topicId);
    if (!topic) {
      throw new Error('Topic not found');
    }
    return topic as unknown as T;
  }
  
  if (url.match(/\/topics\/[^/]+\/follow$/)) {
    const topicId = url.split('/')[2];
    const topic = mockTopics.find(t => t.id === topicId);
    if (topic) {
      topic.isFollowed = !topic.isFollowed;
      topic.followersCount += topic.isFollowed ? 1 : -1;
    }
    return { success: true, isFollowed: topic?.isFollowed } as unknown as T;
  }
  
  if (url === '/users/search') {
    const keyword = params?.keyword || '';
    const users = mockUsers.filter(u => 
      u.username.includes(keyword) || u.bio.includes(keyword)
    ).slice(0, 20);
    return users as unknown as T;
  }
  
  throw new Error(`API not found: ${method} ${url}`);
}
