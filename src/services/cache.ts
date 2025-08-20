import Redis from 'ioredis';

const redisClient = new Redis();

export const setCache = async (key: string, value: any, expiry: number = 3600) => {
  await redisClient.set(key, JSON.stringify(value), 'EX', expiry);
};

export const getCache = async (key: string) => {
  const data = await redisClient.get(key);
  return data ? JSON.parse(data) : null;
};

export const deleteCache = async (key: string) => {
  await redisClient.del(key);
};

export default redisClient;