import { Queue, Worker, QueueScheduler } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis();
new QueueScheduler('taskQueue', { connection });

export const taskQueue = new Queue('taskQueue', { connection });

export const addTaskToQueue = async (name: string, data: any) => {
  try {
    await taskQueue.add(name, data);
  } catch (error) {
    console.error('Error adding task to queue:', error);
  }
};

export const processQueue = (name: string, processor: (job: any) => Promise<void>) => {
  new Worker('taskQueue', async (job) => {
    if (job.name === name) {
      try {
        await processor(job);
      } catch (error) {
        console.error('Error processing job:', error);
      }
    }
  }, { connection });
};