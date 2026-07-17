import instance from '@/config/instance/instance';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

const usePatchData = <TResponse = unknown, TBody = unknown>({
  url,
  id,
  mutationOptions = {},
}: {
  url: string;
  id?: string | number;
  mutationOptions?: Omit<
    UseMutationOptions<TResponse, Error, TBody>,
    'mutationKey' | 'mutationFn'
  >;
}) => {
  return useMutation<TResponse, Error, TBody>({
    mutationFn: async (body: TBody): Promise<TResponse> => {
      const patchUrl = id ? `${url}/${id}` : url;
      const response = await instance.patch({
        url: patchUrl,
        data: body,
      });

      if (response?.statusCode === 200 || response?.statusCode === 201 || response?.status === 200 || response?.success) {
        return response as TResponse;
      }
      throw new Error(response?.message || 'Failed to update data');
    },
    ...mutationOptions,
  });
};

export default usePatchData;
