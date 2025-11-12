import { UUID } from '@utils/common';

export type FeedParams = {
  page?: number;
  size?: number;
  feed_type?: string | number;
  feed_contains?: string;
  user_id?: string;
  search_query?: string;
};

export type IFeed = {
  user_id?: string;
  id: string;
  name: string;
  description_work: string;
  photo?: string;
  created_at: string;
  status: string;
  author: AuthorItem;
  post?: {
    id: string;
  };
  article: {
    is_limited_access: boolean;
    authors: string;
    journal: string;
    years: string;
    volumes: number;
    pages: number;
    full_text: string;
    url?: string;
    doi?: string;
    pdf_file?: string;
    keywords: ITopicItem[];
  };
  topics: ITopicItem[];
  is_liked_by_current_user?: boolean;
  is_saved_to_favorite?: boolean;
  likes_count: number;
  views_count: number;
  favorites_count: number;
  is_author_me: boolean;
  is_archive: boolean;
};

export type AuthorItem = {
  username: string;
  first_name: string;
  last_name: string;
  id: string;
  profile_picture: string;
  following_count: number;
  followers_count: number;
  profile_id: string;
  publications_count: number;
  status: string;
  profile: {
    id: UUID;
    profile_picture?: string;
  };
};

export type RecommendAuthors = {
  username: string;
  first_name: string;
  last_name: string;
  profile: {
    id: string;
    profile_picture: string;
  };
  id: UUID;
};

export type AuthorPicture = {
  id: string;
  profile_picture: string;
};

export type ITopicItem = {
  name: string;
  code: string;
};

export type IKeywordItem = {
  name: string;
  code: string;
};

export type IArticleResponse = {
  items: IArticleDTO[];
  total: number;
  page: number;
  size: number;
  pages: number;
};

export type IFeedResponse = {
  items: IFeed[];
  total: number;
  page: number;
  size: number;
  pages: number;
};

export type IArticleTopics = {
  name: string;
  code: string;
};

export type IArticleDTO = {
  user_id: string;
  article?: IArticleItem;
  description_work: string;
  is_archive: boolean;
  is_deferred: boolean;
  is_draft: boolean;
  is_lock: boolean;
  is_new: boolean;
  is_trend: boolean;
  name: string;
  topics: ITopicItem[];
  post?: IPostItem;
};

export type IArticleCardDTO = {
  id: string;
  user_id: string;
  article: IArticleItem;
  is_author_me: boolean;
  author: AuthorItem;
  post: IPostItem;
  created_at: Date;
  description_work: string;
  is_archive: boolean;
  is_deferred: boolean;
  is_draft: boolean;
  is_lock: boolean;
  is_new: boolean;
  favorites_count: number;
  is_saved_to_favorite: boolean;
  is_trend: boolean;
  name: string;
  photo: string;
  topics: ITopicItem[];
  updated_at: Date;
  is_liked_by_current_user: boolean | null;
  likes_count: number;
};

export type IArticleCardPayload = {
  publication_id?: string;
};

export type IArticleCardResponse = {
  data: {
    id: UUID;
    publication_id: string;
    user_id: string;
  };
};

export type IArticleItem = {
  is_limited_access: boolean;
  authors: string;
  journal: string;
  years: string;
  volumes: number;
  pages: number;
  full_text: string;
  url: string;
  doi: string;
  pdf_file?: string;
  keywords: IKeywordItem[];
};

export type IPostItem = {
  id?: string;
  full_text: string;
};

export type DoiParams = {
  doi?: string;
};

export type IDoiResponse = {
  title: string;
  author: string;
  container_title: string;
  date_parts: string;
  page: string;
  volume: string;
};

export type ArchiveFeedParams = {
  value?: boolean;
  publication_id: UUID;
};

export type IOptionSelect = {
  id: UUID;
  label: string;
};
