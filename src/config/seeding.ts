/* Seeding configuration */
import { exec } from 'child_process';

export const runSeeding = () => {
  exec('npx sequelize-cli db:seed:all', (error, stdout, stderr) => {
    if (error) {
      console.error(`Seeding error: ${stderr}`);
      throw error;
    }
    console.log(`Seeding output: ${stdout}`);
  });
};
