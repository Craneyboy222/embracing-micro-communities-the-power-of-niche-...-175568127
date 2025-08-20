import { User, Community, Topic, Post, Message } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
  update(id: number, user: Partial<User>): Promise<User>;
  delete(id: number): Promise<void>;
}

export interface CommunityRepository {
  findById(id: number): Promise<Community | null>;
  create(community: Partial<Community>): Promise<Community>;
  update(id: number, community: Partial<Community>): Promise<Community>;
  delete(id: number): Promise<void>;
}

export interface TopicRepository {
  findById(id: number): Promise<Topic | null>;
  create(topic: Partial<Topic>): Promise<Topic>;
  update(id: number, topic: Partial<Topic>): Promise<Topic>;
  delete(id: number): Promise<void>;
}

export interface PostRepository {
  findById(id: number): Promise<Post | null>;
  create(post: Partial<Post>): Promise<Post>;
  update(id: number, post: Partial<Post>): Promise<Post>;
  delete(id: number): Promise<void>;
}

export interface MessageRepository {
  findById(id: number): Promise<Message | null>;
  create(message: Partial<Message>): Promise<Message>;
  delete(id: number): Promise<void>;
}