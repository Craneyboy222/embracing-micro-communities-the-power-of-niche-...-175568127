import fs from 'fs';
import path from 'path';

const auditFilePath = path.join(__dirname, '../../logs/audit.log');

export const logAuditEvent = (event: string) => {
  const timestamp = new Date().toISOString();
  fs.appendFileSync(auditFilePath, `${timestamp} - ${event}\n`);
};