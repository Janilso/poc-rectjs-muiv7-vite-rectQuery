import api from '@services/api';
import { MUTATION_KEY } from '@services/common/mutationsKeys';
import { ENDPOINTS } from '@services/endpoints';
import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { PayloadProduto, ProductResponse } from './types';

async function postApiProduto(params: PayloadProduto) {
  return (await api.post<ProductResponse>(`${ENDPOINTS.PRODUTOS()}`, params))
    .data;
}

export function useCriarProduto() {
  const {
    data: dataCriarProduto,
    isPending: isLoadingCriarProduto,
    error: errorCriarProduto,
    mutate: mutateCriarProduto,
  } = useMutation<ProductResponse, AxiosError<Error>, PayloadProduto>({
    mutationKey: [MUTATION_KEY.CRIAR_PRODUTO],
    mutationFn: postApiProduto,
  });

  return {
    dataCriarProduto,
    isLoadingCriarProduto,
    errorCriarProduto,
    mutateCriarProduto,
  };
}
