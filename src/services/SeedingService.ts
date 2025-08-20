import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  async seedInitialData(): Promise<void> {
    try {
      await this.dbService.query('INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)', ['admin', 'admin@example.com', 'hashed_password']);
      console.log('Seeding completed successfully.');
    } catch (err) {
      console.error('Seeding error:', err);
      throw err;
    }
  }
}
