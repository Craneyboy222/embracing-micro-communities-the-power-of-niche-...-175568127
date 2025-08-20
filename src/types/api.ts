/* API types */

/**
 * Represents a standard API response structure.
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

/**
 * Represents pagination information for API responses.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}