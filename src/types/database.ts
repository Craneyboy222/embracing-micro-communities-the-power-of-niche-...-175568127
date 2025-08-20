/* Database types */

/**
 * Represents a community in the database.
 */
export interface Community {
  id: number;
  name: string;
  description: string;
  creatorId: number;
  createdAt: Date;
}

/**
 * Represents a topic within a community.
 */
export interface Topic {
  id: number;
  title: string;
  communityId: number;
  createdAt: Date;
}

/**
 * Represents a post in a topic.
 */
export interface Post {
  id: number;
  content: string;
  topicId: number;
  authorId: number;
  createdAt: Date;
}

/**
 * Represents a private message between users.
 */
export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  sentAt: Date;
}