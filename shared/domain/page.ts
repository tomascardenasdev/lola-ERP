/** A page of results plus the total number of matches across all pages. */
export interface Page<T> {
  items: T[];
  total: number;
}

export interface PageRequest {
  /** 1-based page number. */
  page: number;
  pageSize: number;
}
