/* Migration configuration */
import { exec } from 'child_process';

export const runMigrations = () => {
  exec('npx sequelize-cli db:migrate', (error, stdout, stderr) => {
    if (error) {
      console.error(`Migration error: ${stderr}`);
      throw error;
    }
    console.log(`Migration output: ${stdout}`);
  });
};
