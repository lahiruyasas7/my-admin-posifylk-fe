import {
  Product,
  CreateProduct,
  ProductPaginator,
  QueryOptions,
  GetParams,
  ProductQueryOptions,
  GenerateDescriptionInput,
  Inventory,
  CreateInventory,
} from '@/types';
import { API_ENDPOINTS } from './api-endpoints';
import { crudFactory } from './curd-factory';
import { HttpClient } from './http-client';

export const inventoryClient = {
  ...crudFactory<Inventory, QueryOptions, CreateInventory>(API_ENDPOINTS.INVENTORY),
  get({ id }: GetParams) {
    return HttpClient.get<Inventory>(`${API_ENDPOINTS.INVENTORY}/${id}`);
  },
  getOne(id: string) {
    return HttpClient.get<Inventory>(`${API_ENDPOINTS.INVENTORY}/${id}`);
  },
  paginated: ({
    type,
    name,
    categories,
    shop_id,
    product_type,
    status,
    page,
    ...params
  }: Partial<ProductQueryOptions>) => {
    return HttpClient.get<ProductPaginator>(`${API_ENDPOINTS.INVENTORY}?page=${page}&count=10`, {
      searchJoin: 'and',
      with: 'shop;type;categories',
      shop_id,
      ...params,
      search: HttpClient.formatSearchParams({
        type,
        name,
        categories,
        shop_id,
        product_type,
        status,
      }),
    });
  },
  nonPaginated: ({
    type,
    name,
    categories,
    shop_id,
    product_type,
    status,
    page,
    ...params
  }: Partial<ProductQueryOptions>) => {
    return HttpClient.get<ProductPaginator>(`${API_ENDPOINTS.INVENTORY}/all?page=${page}&count=10`, {
      searchJoin: 'and',
      with: 'shop;type;categories',
      shop_id,
      ...params,
      search: HttpClient.formatSearchParams({
        type,
        name,
        categories,
        shop_id,
        product_type,
        status,
      }),
    });
  },
};
