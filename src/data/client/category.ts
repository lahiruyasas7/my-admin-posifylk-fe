import {
  Category,
  CategoryPaginator,
  CategoryQueryOptions,
  CreateCategoryInput,
  QueryOptions,
} from '@/types';
import { API_ENDPOINTS } from './api-endpoints';
import { crudFactory } from './curd-factory';
import { HttpClient } from './http-client';

export const categoryClient = {
  ...crudFactory<Category, QueryOptions, CreateCategoryInput>(
    API_ENDPOINTS.CATEGORIES
  ),  
  paginated: (page=1) => {
    return HttpClient.get<Category>(API_ENDPOINTS.CATEGORIES, {
      page: page || 1,  
      count: 10,
      // ...params,
      // search: HttpClient.formatSearchParams({ type, name }),
    });
  },
  getAll: (page=1) => {
    return HttpClient.get<Category>(API_ENDPOINTS.CATEGORIES + '/all', {
      page: page || 1,  
      count: 10,
      // ...params,
      // search: HttpClient.formatSearchParams({ type, name }),
    });
  },
};
