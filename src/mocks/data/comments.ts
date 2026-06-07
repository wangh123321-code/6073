import type { Comment } from '@/types';
import { mockUsers, currentUser, randomItem, randomDate } from './users';
import { generateId } from '@/utils/format';

const commentContents = [
  '太可爱了吧！！！吸爆！',
  '同款橘猫，我家的已经20斤了...',
  '我家猫也这样！！！',
  '哈哈哈哈笑死我了，猫的心思你别猜',
  '求教程！怎么教握手的',
  '太真实了，每天凌晨准时蹦迪',
  '可爱到昏厥，好想rua！',
  '同款快递盒爱好者+1',
  '这眼睛也太好看了吧，什么品种呀',
  '我也想有这样的猫，羡慕哭了',
  '猫：这届铲屎官真难带',
  '请问你家猫还缺铲屎官吗？我可以！',
  '同款猫窝不睡星人，钱都白花了',
  '我家猫也是，洗澡像要杀了它一样',
  '太可爱了，建议发到热门让大家都看看',
  '我家猫也会蹲厕所门口，完全没有隐私',
  '猫咪：愚蠢的人类，这是朕的江山',
  '建议每天发一条，我爱看！',
  '哈哈哈哈同一个世界同一只猫',
  '这毛色也太好看了，金灿灿的',
  '@xxx 快来看这只猫！和你家的好像',
  '我家猫也是这个德行，我已经放弃了',
  '好可爱啊，请问是弟弟还是妹妹呀',
  '我的天，这颜值也太高了吧',
  '养猫千日，用猫一时，冬天的暖脚宝有了',
  '我不羡慕，我真的不羡慕（眼泪不争气地流下来）',
  '这小肉垫我能玩一年！',
  '请问还收猫吗？我可以当猫',
  '猫猫这么可爱，当然是选择原谅它啊',
  '我家猫也是，每天早上准时叫我起床喂饭',
];

const allUsers = [...mockUsers, currentUser];

function generateComment(postId: string, parentId: string | null = null, depth: number = 0): Comment {
  const user = randomItem(allUsers);
  const replyToUser = parentId && Math.random() > 0.5 ? randomItem(allUsers) : undefined;
  
  return {
    id: generateId(),
    postId,
    userId: user.id,
    user: user,
    parentId,
    replyToUser,
    content: randomItem(commentContents),
    images: Math.random() > 0.8 ? [randomItem([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20meme%20funny%20face&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=funny%20cat%20reaction%20picture&image_size=square',
    ])] : [],
    likes: Math.floor(Math.random() * 100),
    isLiked: Math.random() > 0.8,
    createdAt: randomDate(7),
    replies: [],
    repliesCount: 0,
  };
}

export function generateCommentsForPost(postId: string, count: number = 20): Comment[] {
  const comments: Comment[] = [];
  
  for (let i = 0; i < count; i++) {
    const comment = generateComment(postId);
    
    if (Math.random() > 0.5) {
      const replyCount = Math.floor(Math.random() * 5);
      const replies: Comment[] = [];
      
      for (let j = 0; j < replyCount; j++) {
        const reply = generateComment(postId, comment.id, 1);
        replies.push(reply);
        
        if (Math.random() > 0.7) {
          const nestedReply = generateComment(postId, reply.id, 2);
          reply.replies = [nestedReply];
          reply.repliesCount = 1;
        }
      }
      
      comment.replies = replies;
      comment.repliesCount = replies.length + replies.reduce((sum, r) => sum + (r.repliesCount || 0), 0);
    }
    
    comments.push(comment);
  }
  
  return comments.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export const mockComments: Record<string, Comment[]> = {};

export function getCommentsByPostId(postId: string): Comment[] {
  if (!mockComments[postId]) {
    mockComments[postId] = generateCommentsForPost(postId, Math.floor(Math.random() * 30) + 10);
  }
  return mockComments[postId];
}

export function addComment(postId: string, content: string, parentId?: string, replyToUserId?: string): Comment {
  const replyToUser = replyToUserId ? allUsers.find(u => u.id === replyToUserId) : undefined;
  
  const newComment: Comment = {
    id: generateId(),
    postId,
    userId: currentUser.id,
    user: currentUser,
    parentId: parentId || null,
    replyToUser,
    content,
    images: [],
    likes: 0,
    isLiked: false,
    createdAt: new Date().toISOString(),
    replies: [],
    repliesCount: 0,
  };
  
  if (!mockComments[postId]) {
    mockComments[postId] = [];
  }
  
  if (parentId) {
    function addToParent(comments: Comment[]): boolean {
      for (const comment of comments) {
        if (comment.id === parentId) {
          if (!comment.replies) comment.replies = [];
          comment.replies.unshift(newComment);
          comment.repliesCount = (comment.repliesCount || 0) + 1;
          return true;
        }
        if (comment.replies && addToParent(comment.replies)) {
          return true;
        }
      }
      return false;
    }
    addToParent(mockComments[postId]);
  } else {
    mockComments[postId].unshift(newComment);
  }
  
  return newComment;
}
