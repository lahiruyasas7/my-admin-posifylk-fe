import type { GetParams, PaginatorInfo } from '@/types';
import { HttpClient } from './http-client';
import { API_ENDPOINTS } from './api-endpoints';

interface LanguageParam {
  language: string;
}

export function crudFactory<Type, QueryParams extends LanguageParam, InputType>(
  endpoint: string
) {
  return {
    all(params: QueryParams) {
      return HttpClient.get<Type[]>(endpoint, params);
    },
    paginated(params: QueryParams) {
      return HttpClient.get<PaginatorInfo<Type>>(endpoint, params);
    },
    get({ id }: GetParams) {
      return HttpClient.get<Type>(`${endpoint}/${id}`
        // , { language }
      );
    },
      create(data: InputType) { 
      return HttpClient.post<Type>(endpoint, data);
    },
    update(data: any) {
      const { id, ...rest } = data;
      return HttpClient.put<Type>(`${endpoint}/${id}`, rest);
    },
    delete({ id }: { id: string }) {
      return HttpClient.delete<boolean>(`${endpoint}/${id}`);
    },
  };
}
