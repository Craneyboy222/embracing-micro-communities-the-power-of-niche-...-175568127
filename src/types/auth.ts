/* Authentication types */

/**
 * Represents a JWT token payload.
 */
export interface JWTPayload {
  userId: number;
  username: string;
  email: string;
  /** Token expiration time in seconds */
  exp: number;
}

/**
 * Represents the authentication response.
 */
export interface AuthResponse {
  token: string;
}