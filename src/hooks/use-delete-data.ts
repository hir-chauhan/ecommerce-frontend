import instance from '@/config/instance/instance';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

const useDeleteData = <TResponse = unknown>({
  url,
  id,
  mutationOptions = {},
}: {
  url: string;
  id?: string | number;
  mutationOptions?: Omit<
    UseMutationOptions<TResponse, Error, void>,
    'mutationKey' | 'mutationFn'
  >;
}) => {
  return useMutation<TResponse, Error, void>({
    mutationFn: async (): Promise<TResponse> => {
      const deleteUrl = id ? `${url}/${id}` : url;
      const response = await instance.delete({
        url: deleteUrl,
      });

      if (response?.statusCode === 200 || response?.statusCode === 201 || response?.status === 200 || response?.success) {
        return response as TResponse;
      }
      throw new Error(response?.message || 'Failed to delete data');
    },
    ...mutationOptions,
  });
};

export default useDeleteData;
