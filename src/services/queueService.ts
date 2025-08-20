import Queue from 'bull';

class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue');
    this.jobQueue.process(this.processJob);
  }

  public async addJob(data: object): Promise<void> {
    try {
      await this.jobQueue.add(data);
      console.log('Job added to queue');
    } catch (error) {
      console.error('Error adding job to queue:', error);
    }
  }

  private async processJob(job: Queue.Job): Promise<void> {
    console.log('Processing job:', job.data);
    // Implement job processing logic here
  }
}

export const queueService = new QueueService();