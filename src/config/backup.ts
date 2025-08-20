/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Number of days to retain backups
  storageLocation: 's3://enterprise-backups/',
  encryption: {
    enabled: true,
    algorithm: 'AES-256-CBC'
  },
  notification: {
    enabled: true,
    email: 'admin@enterprise.com'
  }
};
