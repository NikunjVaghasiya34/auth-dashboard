export interface User {
  id: number;
  name: string;
  email: string;
}

export type SortOrder = "asc" | "desc";

export interface UsersQueryParams {
  page: number;
  limit: number;
  sortBy: keyof User;
  order: SortOrder;
  search: string;
}

export interface UsersApiResponse {
  users: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
