import type { Topic, TopicCategory } from '@/types';
import { generateId } from '@/utils/format';

const topicCategories: TopicCategory[] = [
  { id: 'daily', name: '日常', icon: '☀️' },
  { id: 'cute', name: '萌宠时刻', icon: '🥰' },
  { id: 'health', name: '健康护理', icon: '💊' },
  { id: 'food', name: '猫粮零食', icon: '🍖' },
  { id: 'toy', name: '玩具用品', icon: '🧸' },
  { id: 'adopt', name: '领养救助', icon: '🏠' },
  { id: 'breed', name: '品种百科', icon: '📚' },
  { id: 'story', name: '养猫故事', icon: '📖' },
];

const topicData = [
  { name: '猫咪日常', category: 'daily', description: '分享你家猫咪的每一天，无论是睡觉、吃饭还是拆家，都是值得记录的美好瞬间~', postsCount: 12580, followersCount: 8920 },
  { name: '第一次见我家猫', category: 'story', description: '记录你和猫咪第一次见面的场景，是命中注定还是意外惊喜？', postsCount: 8934, followersCount: 6780 },
  { name: '我家橘猫是猪', category: 'cute', description: '橘猫：不是胖，是可爱在膨胀！快来晒你家的橘猪~', postsCount: 15678, followersCount: 12340 },
  { name: '猫咪奇葩睡姿', category: 'cute', description: '千奇百怪的睡姿大赏，看看谁家猫咪最会睡！', postsCount: 23456, followersCount: 18900 },
  { name: '新手养猫指南', category: 'health', description: '从接猫回家到日常护理，新手必看的养猫知识合集', postsCount: 6789, followersCount: 15600 },
  { name: '猫粮红黑榜', category: 'food', description: '养猫家庭必看！哪些猫粮值得买，哪些要避雷', postsCount: 4567, followersCount: 23400 },
  { name: '猫咪自制零食', category: 'food', description: '健康又美味，给主子做点不一样的小零食吧', postsCount: 3456, followersCount: 8900 },
  { name: '流浪猫救助', category: 'adopt', description: '每一个小生命都值得被温柔以待，分享你的救助故事', postsCount: 5678, followersCount: 12000 },
  { name: '领养代替购买', category: 'adopt', description: '用领养代替购买，给流浪的毛孩子一个家', postsCount: 7890, followersCount: 34500 },
  { name: '英短猫爱好者', category: 'breed', description: '圆脸大眼的英短控集合！分享你家英短的日常', postsCount: 9876, followersCount: 15600 },
  { name: '布偶猫的天堂', category: 'breed', description: '仙女猫聚集地，布偶猫家长看过来~', postsCount: 8765, followersCount: 18900 },
  { name: '中华田园猫', category: 'breed', description: '我大中华田园猫最棒！不接受反驳！', postsCount: 11234, followersCount: 21000 },
  { name: '猫咪玩具测评', category: 'toy', description: '哪些玩具猫咪真的爱？哪些是智商税？', postsCount: 4567, followersCount: 9800 },
  { name: '猫主子的表情包', category: 'cute', description: '你家猫咪有什么经典表情？快来做成表情包！', postsCount: 18900, followersCount: 25600 },
  { name: '猫咪拆家现场', category: 'daily', description: '温馨提示：观看前请先深呼吸...', postsCount: 14567, followersCount: 17800 },
  { name: '猫传腹交流', category: 'health', description: '关于猫传腹的知识分享、治疗经验、互相鼓励', postsCount: 2345, followersCount: 7800 },
  { name: '猫癣怎么办', category: 'health', description: '猫癣治疗经验分享，帮助更多铲屎官少走弯路', postsCount: 3456, followersCount: 8900 },
  { name: '多猫家庭', category: 'daily', description: '家有多只猫是怎样的体验？痛并快乐着！', postsCount: 6789, followersCount: 11200 },
  { name: '猫咪和孩子', category: 'story', description: '当猫咪遇上人类幼崽，会发生什么有趣的事？', postsCount: 5678, followersCount: 13400 },
  { name: '老年猫护理', category: 'health', description: '陪它慢慢变老，老年猫的特殊护理知识', postsCount: 2345, followersCount: 6700 },
];

const topicCovers = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20lying%20on%20sunny%20window%20cozy&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=orange%20tabby%20cat%20very%20fat%20cute&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20sleeping%20upside%20down%20funny%20pose&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kitten%20first%20day%20home%20warm%20scene&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20food%20bowl%20healthy%20meal&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stray%20cat%20being%20rescued%20warm%20hands&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=british%20shorthair%20cat%20round%20face&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ragdoll%20cat%20beautiful%20blue%20eyes&image_size=square',
];

function randomDate(daysAgo: number = 365): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString();
}

export const mockTopics: Topic[] = topicData.map((topic, index) => ({
  id: `topic_${index}`,
  name: topic.name,
  description: topic.description,
  cover: topicCovers[index % topicCovers.length],
  postsCount: topic.postsCount,
  followersCount: topic.followersCount,
  isFollowed: Math.random() > 0.7,
  category: topic.category,
  createdAt: randomDate(730),
}));

export const mockTopicCategories: TopicCategory[] = topicCategories;

export function getTopicsByCategory(categoryId: string): Topic[] {
  if (categoryId === 'all') return mockTopics;
  return mockTopics.filter(t => t.category === categoryId);
}

export function getHotTopics(limit: number = 10): Topic[] {
  return [...mockTopics].sort((a, b) => b.postsCount - a.postsCount).slice(0, limit);
}
