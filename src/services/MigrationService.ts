import { runMigrations } from '../lib/migrations';
import { DatabaseService } from './DatabaseService';

export class MigrationService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  async migrate(): Promise<void> {
    try {
      await runMigrations(this.dbService);
    } catch (err) {
      console.error('Migration error:', err);
      throw err;
    }
  }
}
