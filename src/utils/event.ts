import { EventEmitter } from 'events';

class EventManager extends EventEmitter {}

const eventManager = new EventManager();

export default eventManager;

// Example usage:
// eventManager.on('userRegistered', (user) => console.log('New user registered:', user));
// eventManager.emit('userRegistered', { id: 1, username: 'newuser' });