export interface Topic {
  id: string;
  name: string;
  description: string;
  cover: string;
  postsCount: number;
  followersCount: number;
  isFollowed: boolean;
  category: string;
  createdAt: string;
}

export interface TopicCategory {
  id: string;
  name: string;
  icon: string;
}
