import instance from '@/config/instance/instance';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

const useFetchDetail = <TData = unknown>({
  url,
  id,
  queryOptions = {},
  enabled = true
}: {
  url: string;
  id?: string | number;
  queryOptions?: Omit<
    UseQueryOptions<TData, Error, TData>,
    'queryKey' | 'queryFn'
  >;
  enabled?: boolean;
}) => {
  const fetchUrl = id ? `${url}/${id}` : url;

  return useQuery<TData, Error>({
    queryKey: [url, id],
    queryFn: async (): Promise<TData> => {
      const response = await instance.get({
        url: fetchUrl,
      });

      if (response?.statusCode === 200 || response?.statusCode === 201 || response?.status === 200 || response?.success) {
        return response as TData;
      }
      throw new Error(response?.message || 'Failed to fetch details');
    },
    retry: 1,
    refetchOnWindowFocus: false,
    enabled: !!url && enabled,
    staleTime: 0,
    ...queryOptions
  });
};

export default useFetchDetail;
