import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/Analytics';

class AnalyticsService {
  public async trackEvent(eventType: string, userId: number, metadata: object): Promise<void> {
    try {
      await Analytics.create({ eventType, userId, metadata });
      console.log('Event tracked:', eventType);
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  }

  public async getReports(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const reports = await Analytics.findAll();
      res.status(200).json(reports);
    } catch (error) {
      console.error('Error fetching reports:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const analyticsService = new AnalyticsService();