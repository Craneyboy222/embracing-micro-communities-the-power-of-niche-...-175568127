/* TypeScript types */

export interface User {
  id: number;
  username: string;
  email: string;
  profileData: Record<string, any>;
}

export interface Community {
  id: number;
  name: string;
  description: string;
  creatorId: number;
}

export interface Topic {
  id: number;
  title: string;
  communityId: number;
}

export interface Post {
  id: number;
  content: string;
  topicId: number;
  authorId: number;
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
}
