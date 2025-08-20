import Redis from 'ioredis';

class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  public async set(key: string, value: string, ttl: number): Promise<void> {
    try {
      await this.client.set(key, value, 'EX', ttl);
      console.log('Cache set for key:', key);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  public async get(key: string): Promise<string | null> {
    try {
      return await this.client.get(key);
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}

export const cacheService = new CacheService();