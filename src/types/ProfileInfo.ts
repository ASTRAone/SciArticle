import { UUID } from '@utils/common';
import { IArticleTopics } from './Feed';

export type IProfileResponse = {
  id: UUID;
  user_id: UUID;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  profile_picture?: string;
  background: string | null;
  bio: string | null;
  followers_count: number;
  following_count: number;
  publications_count: number;
  favorites_count: number;
  favorited_by_count: number;
  comment_left: number;
  comment_received: number;
  article_count: number;
  status: string;
  likes_count: number;
  liked_by_count: number;
  topics: IArticleTopics[];
};

export type IFollowUser = {
  user_to_follow?: string;
  current_profile?: string;
};

export type IUnFollowUser = {
  user_to_unfollow?: string;
  current_profile?: string;
};

export type IProfilePayload = {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  profile_picture: string;
  topics: IArticleTopics[];
  background: string;
  bio: string;
};

export type IProfileUpdateData = {
  profile_data: IProfileInfo;
  profile_picture: string;
};

export type IProfileInfo = {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  profile_picture: string;
  background: string;
  bio: string;
};
