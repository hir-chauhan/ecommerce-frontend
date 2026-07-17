import instance from '@/config/instance/instance';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

const usePostData = <TResponse = unknown, TBody = unknown>({
  url,
  mutationOptions = {},
}: {
  url: string;
  mutationOptions?: Omit<
    UseMutationOptions<TResponse, Error, TBody>,
    'mutationKey' | 'mutationFn'
  >;
}) => {
  return useMutation<TResponse, Error, TBody>({
    mutationFn: async (body: TBody): Promise<TResponse> => {
      const response = await instance.post({
        url,
        data: body,
      });

      if (
        response?.statusCode === 200 ||
        response?.statusCode === 201 ||
        response?.status === 200 ||
        response?.success ||
        response?.access_token ||
        (response && !response.message)
      ) {
        return response as TResponse;
      }
      throw new Error(response?.message || 'Failed to submit data');
    },
    ...mutationOptions,
  });
};

export default usePostData;
