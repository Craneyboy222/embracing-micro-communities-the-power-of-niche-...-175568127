export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_data: any;
}

export interface Community {
  id: number;
  name: string;
  description: string;
  creator_id: number;
  created_at: Date;
}

export interface Topic {
  id: number;
  title: string;
  community_id: number;
  created_at: Date;
}

export interface Post {
  id: number;
  content: string;
  topic_id: number;
  author_id: number;
  created_at: Date;
}

export interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  content: string;
  sent_at: Date;
}