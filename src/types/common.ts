/* Common types */

/**
 * Represents a timestamped entity.
 */
export interface Timestamped {
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Represents an entity with an ID.
 */
export interface Identifiable {
  id: number;
}