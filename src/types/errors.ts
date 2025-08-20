/* Error types */

/**
 * Represents a generic error response.
 */
export interface ErrorResponse {
  code: number;
  message: string;
  details?: any;
}

/**
 * Represents an error thrown during authentication.
 */
export interface AuthError extends ErrorResponse {
  code: 401 | 403;
}