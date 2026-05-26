export type ApiResponse<T> = {
  data: T;
  message?: string;
  statusCode?: number;
};

export type ApiErrorPayload = {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
};

export type PaginatedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};
