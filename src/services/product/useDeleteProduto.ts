import api from '@services/api';
import { MUTATION_KEY } from '@services/common/mutationsKeys';
import { ENDPOINTS } from '@services/endpoints';
import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { PayloadDeleteProduto } from './types';

async function deleteApiProduto({ id, onSuccess }: PayloadDeleteProduto) {
  return api
    .delete<boolean>(`${ENDPOINTS.PRODUTOS()}/${id}`)
    .then(({ data }) => {
      onSuccess();
      return data;
    });
}

export function useDeleteProduto() {
  const {
    data: dataDeleteProduto,
    isPending: isLoadingDeleteProduto,
    error: errorDeleteProduto,
    mutate: mutateDeleteProduto,
  } = useMutation<boolean, AxiosError<Error>, PayloadDeleteProduto>({
    mutationKey: [MUTATION_KEY.DELETAR_PRODUTO],
    mutationFn: deleteApiProduto,
  });

  return {
    dataDeleteProduto,
    isLoadingDeleteProduto,
    errorDeleteProduto,
    mutateDeleteProduto,
  };
}
