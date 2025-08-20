import schedule from 'node-schedule';
import { exec } from 'child_process';

class BackupService {
  public scheduleBackups(): void {
    schedule.scheduleJob('0 0 * * *', this.performBackup); // Every day at midnight
  }

  private performBackup(): void {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error('Error during backup:', error);
        return;
      }
      console.log('Backup completed:', stdout);
    });
  }
}

export const backupService = new BackupService();