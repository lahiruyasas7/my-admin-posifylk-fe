import { Config } from '@/config';
import { Routes } from '@/config/routes';
import { API_ENDPOINTS } from '@/data/client/api-endpoints';
import { Shop, ShopPaginator, ShopQueryOptions } from '@/types';
import { adminOnly, getAuthCredentials, hasAccess } from '@/utils/auth-utils';
import { mapPaginatorData } from '@/utils/data-mappers';
import { useTranslation } from 'next-i18next';
import Router, { useRouter } from 'next/router';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import { shopClient } from './client/shop';
import axios from 'axios';

export const useApproveShopMutation = () => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  return useMutation(shopClient.approve, {
    onSuccess: () => {
      toast.success(t('common:successfully-updated'));
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.SHOPS);
    },
  });
};

export const useDisApproveShopMutation = () => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  return useMutation(shopClient.disapprove, {
    onSuccess: () => {
      toast.success(t('common:successfully-updated'));
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.SHOPS);
    },
  });
};

export const useCreateShopMutation = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation(shopClient.create, {
    onSuccess: () => {
      const { permissions } = getAuthCredentials();
      if (hasAccess(adminOnly, permissions)) {
        return router.push(Routes.adminMyShops);
      }
      router.push(Routes.dashboard);
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.STORES);
    },
  });
};

export const useUpdateShopMutation = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation(shopClient.update, {
    onSuccess: async (data) => {
      
      // await router.push(`/${data?.storeId}/edit`, undefined, {
      //   locale: Config.defaultLanguage,
      // });
      toast.success(t('common:successfully-updated'));
    },
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.SHOPS);
    },
  });
};
export const useTransferShopOwnershipMutation = () => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  return useMutation(shopClient.transferShopOwnership, {
    onSuccess: (shop: Shop) => {
      // toast.success(
      //   `${t('common:successfully-transferred')}${shop.owner?.name}`,
      // );
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.SHOPS);
    },
  });
};

export const useShopQuery = ({ slug }: { slug: string }, options?: any) => {
  return useQuery<Shop, Error>(
    [API_ENDPOINTS.SHOPS, { slug }],
    () => shopClient.get({ slug }),
    options,
  );
};

export const useShopsQuery = (options: Partial<ShopQueryOptions>) => {
  // const { data, error, isLoading } = useQuery<ShopPaginator, Error>(
  //   [API_ENDPOINTS.SHOPS, options],
  //   ({ queryKey, pageParam }) =>
  //     shopClient.paginated(Object.assign({}, queryKey[1], pageParam)),
  //   {
  //     keepPreviousData: true,
  //   },
  // );

  // return {
  //   shops: data?.data ?? [],
  //   paginatorInfo: mapPaginatorData(data),
  //   error,
  //   loading: isLoading,
  // };

  const { data, error, isLoading } = useQuery<Shop[], Error>(
    [API_ENDPOINTS.SHOPS, options],
    () => shopClient.paginated(),
    {
      keepPreviousData: true,
    },
  );
  return {
    shops: data ?? [],
    paginatorInfo: null,
    error,
    loading: isLoading,
  };

  // const { data, error, isLoading } = useQuery(
  //   [API_ENDPOINTS.SHOPS, options],
  //   async ({ queryKey }) => {
  //     // const [, queryOptions] = queryKey;
  //     try {
  //       // Fetch data from the API
  //       await new Promise((resolve) => setTimeout(resolve, 1000));
  //       return [];
  //       const response = await axios.get('http://localhost:5601/stores');
  //       console.debug('Stores fetched successfully:', response.data);
  //       return response.data;
  //     } catch (err: any) {
  //       console.error(`Error fetching stores: ${err.message}`, err);
  //       throw new Error(
  //         err.response?.data?.message ?? 'Failed to fetch stores'
  //       );
  //     }
  //   },
  //   {
  //     keepPreviousData: true, // Retain previous data during pagination
  //   }
  // );

  // return {
  //   shops: data ?? [], // Default to an empty array if data is not present
  //   paginatorInfo: null,
  //   error,
  //   loading: isLoading,
  // };
};

export const useInActiveShopsQuery = (options: Partial<ShopQueryOptions>) => {
  // const { data, error, isLoading } = useQuery<ShopPaginator, Error>(
  //   [API_ENDPOINTS.NEW_OR_INACTIVE_SHOPS, options],
  //   ({ queryKey, pageParam }) =>
  //     shopClient.newOrInActiveShops(Object.assign({}, queryKey[1], pageParam)),
  //   {
  //     keepPreviousData: true,
  //   },
  // );

  // return {
  //   shops: data?.data ?? [],
  //   paginatorInfo: mapPaginatorData(data),
  //   error,
  //   loading: isLoading,
  // };
  const { data, error, isLoading } = useQuery<ShopPaginator, Error>(
    [API_ENDPOINTS.STORES + '/active', options],
    ({ queryKey, pageParam }) =>
      shopClient.newOrInActiveShops(Object.assign({}, queryKey[1], pageParam)),
    {
      keepPreviousData: true,
    },
  );

  return {
    shops: data ?? [],
    paginatorInfo: mapPaginatorData(data),
    error,
    loading: isLoading,
  };
};
