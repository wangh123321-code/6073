import type { User, CurrentUser, CatProfile } from '@/types';
import { generateId } from '@/utils/format';

const catAvatars = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20orange%20tabby%20cat%20portrait%20soft%20lighting&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fluffy%20white%20persian%20cat%20big%20eyes&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playful%20british%20shorthair%20blue%20cat&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20siamese%20cat%20blue%20eyes&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=adorable%20ragdoll%20cat%20fluffy&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=curious%20maine%20coon%20cat%20majestic&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sweet%20scottish%20fold%20cat%20rounded%20ears&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playful%20calico%20cat%20colorful&image_size=square',
];

const userAvatars = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20person%20avatar%20warm%20smile%20illustration&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=girl%20with%20cat%20avatar%20cute%20style&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=boy%20holding%20kitten%20avatar%20warm%20tones&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20lover%20avatar%20cozy%20aesthetic&image_size=square',
];

const usernames = [
  '橘猫麻麻', '英短铲屎官', '布偶控', '暹罗小姐', '缅因大人',
  '折耳猫奴', '三花爱好者', '狸花守护者', '奶牛猫主人', '蓝白爸爸',
  '金渐层麻麻', '银渐层控', '无毛猫爱好者', '加菲猫奴', '波斯猫公主',
  '田园猫铲屎官', '流浪猫救助者', '多猫家庭', '猫咖店主', '兽医小姐姐',
];

const bios = [
  '家有两猫一狗，每天都在被治愈~',
  '我的猫是主子，我是奴仆，心甘情愿那种',
  '晒猫狂魔，手机相册里99%都是猫片',
  '养猫三年，从新手到资深铲屎官',
  '不仅爱猫，更懂猫，欢迎交流养猫心得',
  '我家橘猪已经15斤了，还在吃...',
  '家有拆迁队队长（奶牛猫）一枚',
  '每一只流浪猫都值得被爱',
  '猫是生活的解药，撸猫是人生大事',
  '专业吸猫20年，家中喵星人三只',
];

const catNames = ['橘子', '年糕', '汤圆', '布丁', '麻薯', '奶糖', '可乐', '雪碧', '拿铁', '摩卡', '可可', '豆豆', '球球', '毛毛', '乖乖', '闹闹', '皮皮', '球球', '雪球', '煤球'];

const catBreeds = ['橘猫', '英国短毛猫', '布偶猫', '暹罗猫', '缅因猫', '苏格兰折耳', '三花猫', '狸花猫', '奶牛猫', '蓝白', '金渐层', '银渐层', '斯芬克斯', '加菲猫', '波斯猫', '田园猫'];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(daysAgo: number = 365): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  date.setHours(Math.floor(Math.random() * 24));
  date.setMinutes(Math.floor(Math.random() * 60));
  return date.toISOString();
}

export const mockUsers: User[] = usernames.map((name, index) => ({
  id: `user_${index}`,
  username: name,
  avatar: userAvatars[index % userAvatars.length],
  bio: randomItem(bios),
  followersCount: Math.floor(Math.random() * 5000) + 100,
  followingCount: Math.floor(Math.random() * 500) + 50,
  isVerified: Math.random() > 0.7,
  isFollowing: Math.random() > 0.6,
  createdAt: randomDate(730),
}));

export function generateCatProfile(userId: string, index: number): CatProfile {
  return {
    id: `cat_${userId}_${index}`,
    name: randomItem(catNames),
    breed: randomItem(catBreeds),
    age: Math.floor(Math.random() * 120) + 3,
    gender: Math.random() > 0.5 ? 'male' : 'female',
    avatar: catAvatars[index % catAvatars.length],
    personality: randomItem(['粘人', '高冷', '活泼', '慵懒', '贪吃', '胆小', '勇敢', '好奇']),
  };
}

export const currentUser: CurrentUser = {
  id: 'current_user',
  username: '我是铲屎官',
  avatar: userAvatars[0],
  bio: '家有三只猫，每天都很幸福~',
  followersCount: 1234,
  followingCount: 567,
  isVerified: true,
  createdAt: randomDate(365),
  cats: [
    generateCatProfile('current_user', 0),
    generateCatProfile('current_user', 1),
    generateCatProfile('current_user', 2),
  ],
  email: 'catlover@example.com',
  settings: {
    privateProfile: false,
    onlyFriendsCanComment: false,
    notifyLike: true,
    notifyComment: true,
    notifyFollow: true,
  },
};

export { randomItem, randomDate, catAvatars, catNames, catBreeds };
