import type { Post, CatTag } from '@/types';
import { mockUsers, currentUser, randomItem, randomDate, catAvatars, catNames, catBreeds } from './users';
import { mockTopics } from './topics';
import { generateId } from '@/utils/format';

const postContents = [
  '今天主子竟然主动蹭我了！！！感动到哭😭 这是养猫三年来的最高荣誉！',
  '我家橘猪又偷吃了我的外卖...算了，你胖你有理🍗',
  '新买的猫窝不睡，非要睡快递盒，猫的心思你别猜📦',
  '第一次给主子洗澡，场面一度失控...现在全身都是抓痕，但我很快乐',
  '我家猫会握手了！！！虽然只有在有零食的时候才表演🐾',
  '凌晨三点被猫踩脸踩醒，看到它大眼睛看着我，瞬间气就消了',
  '今天带猫咪去体检，医生说它超重了...我不相信！这是壮！不是胖！',
  '我家猫的新爱好：坐在窗边看鸟，一看就是一下午🐦',
  '刚拖完地就被猫踩了一串梅花印，算了，这是它给我的礼物🎁',
  '你们的猫也会在你上厕所的时候守在门口吗？感觉完全没有隐私了🚽',
  '我家猫咪今天学会了开抽屉，我的零食不保了...',
  '今天回家发现花瓶碎了，猫：不是我干的，是花瓶先动手的',
  '冬天来了，我家猫开始长猫癣了，求推荐好用的药膏🙏',
  '养了第二只猫之后，老大看我的眼神都变了...仿佛我是出轨的渣男',
  '我家猫真的太粘人了，走到哪跟到哪，上厕所也要跟着，幸福感爆棚',
  '今天给猫剪指甲，它以为我要剪它的命，叫得整栋楼都听见了',
  '我家橘猫现在15斤了，医生让减肥，但它卖萌我就忍不住给零食...',
  '猫咪发情期太可怕了，连夜预约了绝育手术，等恢复了就带你去割蛋蛋',
  '今天在楼下喂了一只流浪猫，它跟着我到了楼下，心都化了，但家里已经三只了...',
  '我家猫喜欢睡在我的电脑上，导致我每天都没法工作，老板问我为啥摸鱼，我说是猫干的他信吗',
  '新买的逗猫棒，猫玩得比我还嗨，感觉智商受到了侮辱',
  '今天拍了一组猫咪表情包，每一张都想用来当头像',
  '猫咪掉毛季到了，每天扫地都能扫出一只新猫，考虑要不要收集起来做个毛毡',
  '我家猫睡觉打呼噜，声音比我爸还大，现在我要戴耳塞才能睡着',
  '今天猫咪突然在我面前翻肚皮，这是信任我的表现对吧！！！',
  '家里来客人了，我家猫立刻躲到床底下，平时在家称王称霸的劲儿去哪了',
  '我家猫喝水必须用流动水，为了它专门买了饮水机，结果它还是喜欢喝马桶里的...',
  '今天给猫买了个新项圈，戴上之后它不会走路了，笑死我了',
  '我家猫咪的睡姿太奇葩了，每次看到都忍不住想拍下来',
  '养猫之后手机内存就没够过，相册里99%都是猫片，删哪张都舍不得',
];

const postImages = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20playing%20with%20yarn%20ball%20warm%20lighting&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=orange%20tabby%20cat%20sitting%20in%20cardboard%20box&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fluffy%20white%20cat%20sleeping%20on%20bed%20cozy&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kitten%20playing%20with%20laser%20pointer%20excited&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20wearing%20cute%20hat%20funny%20portrait&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=two%20cats%20cuddling%20together%20sweet&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20sitting%20by%20window%20looking%20outside&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20being%20bathed%20in%20sink%20wet%20funny&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20with%20heart%20shape%20paw%20cute&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20knocking%20over%20vase%20mischievous&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20hiding%20under%20blanket%20peeking&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20stretching%20yoga%20pose%20funny&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kitten%20drinking%20milk%20adorable&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20on%20keyboard%20preventing%20work&image_size=square_hd',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20with%20christmas%20outfit%20cute&image_size=square_hd',
];

function generateCatTag(): CatTag {
  return {
    id: generateId(),
    name: randomItem(catNames),
    breed: randomItem(catBreeds),
    age: Math.floor(Math.random() * 120) + 3,
    avatar: randomItem(catAvatars),
  };
}

function generateRandomImages(): string[] {
  const count = Math.floor(Math.random() * 4) + 1;
  const shuffled = [...postImages].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function generateRandomTopics(): string[] {
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = [...mockTopics].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(t => t.name);
}

const allUsers = [...mockUsers, currentUser];

function generatePost(index: number): Post {
  const user = randomItem(allUsers);
  const imageCount = Math.random() > 0.3 ? Math.floor(Math.random() * 4) + 1 : 1;
  
  return {
    id: `post_${index}`,
    userId: user.id,
    user: user,
    content: randomItem(postContents),
    images: generateRandomImages(),
    catTags: Array.from({ length: Math.floor(Math.random() * 2) + 1 }, () => generateCatTag()),
    topics: generateRandomTopics(),
    visibility: Math.random() > 0.9 ? 'friends' : 'public',
    likes: Math.floor(Math.random() * 5000) + 10,
    comments: Math.floor(Math.random() * 500) + 1,
    shares: Math.floor(Math.random() * 100),
    isLiked: Math.random() > 0.7,
    isCollected: Math.random() > 0.85,
    createdAt: randomDate(30),
  };
}

export const mockPosts: Post[] = Array.from({ length: 100 }, (_, i) => generatePost(i));

export function getPostById(id: string): Post | undefined {
  return mockPosts.find(p => p.id === id);
}

export function getPostsByUser(userId: string): Post[] {
  return mockPosts.filter(p => p.userId === userId);
}

export function getPostsByTopic(topicName: string): Post[] {
  return mockPosts.filter(p => p.topics.includes(topicName));
}

export function getFollowedPosts(): Post[] {
  return mockPosts.filter(p => p.user.isFollowing);
}

export function getRecommendedPosts(): Post[] {
  return mockPosts;
}

export function getLikedPosts(): Post[] {
  return mockPosts.filter(p => p.isLiked);
}

export function getCollectedPosts(): Post[] {
  return mockPosts.filter(p => p.isCollected);
}
