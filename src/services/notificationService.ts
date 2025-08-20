import { Server } from 'socket.io';

const io = new Server();

export const sendNotification = (userId: string, message: string) => {
  try {
    io.to(userId).emit('notification', message);
    console.log('Notification sent successfully');
  } catch (error) {
    console.error('Error sending notification:', error);
    throw new Error('Error sending notification');
  }
};

// Additional notification service functions can be added here