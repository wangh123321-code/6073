export interface User {
  id: string;
  username: string;
  avatar: string;
  bio: string;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
  isFollowing?: boolean;
  createdAt: string;
}

export interface CatProfile {
  id: string;
  name: string;
  breed: string;
  age: number;
  gender: 'male' | 'female';
  avatar: string;
  birthday?: string;
  weight?: number;
  personality?: string;
}

export interface CurrentUser extends User {
  cats: CatProfile[];
  email?: string;
  phone?: string;
  settings: UserSettings;
}

export interface UserSettings {
  privateProfile: boolean;
  onlyFriendsCanComment: boolean;
  notifyLike: boolean;
  notifyComment: boolean;
  notifyFollow: boolean;
}
