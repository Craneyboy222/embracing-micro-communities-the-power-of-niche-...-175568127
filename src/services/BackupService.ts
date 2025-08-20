import { exec } from 'child_process';

export class BackupService {
  async createBackup(): Promise<void> {
    const command = 'pg_dump $DATABASE_URL > backup.sql';
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw error;
      }
      console.log('Backup completed successfully:', stdout);
    });
  }

  async restoreBackup(filePath: string): Promise<void> {
    const command = `psql $DATABASE_URL < ${filePath}`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Restore error:', error);
        throw error;
      }
      console.log('Restore completed successfully:', stdout);
    });
  }
}
