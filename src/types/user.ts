/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  profileData: UserProfileData;
}

/**
 * Represents additional profile data for a user.
 */
export interface UserProfileData {
  bio?: string;
  avatarUrl?: string;
  [key: string]: any;
}

/**
 * Represents a user's registration data.
 */
export interface UserRegistration {
  username: string;
  email: string;
  password: string;
}

/**
 * Represents a user's login credentials.
 */
export interface UserCredentials {
  email: string;
  password: string;
}