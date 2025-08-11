import api from '@services/api';
import { ENDPOINTS } from '@services/endpoints';
import { QUERY_KEY } from '@services/common/queryKeys';
import type { AxiosError } from 'axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { ProductResponse, UseBuscarProdutos } from './types';

async function getApiProdutos() {
  return (await api.get<ProductResponse[]>(`${ENDPOINTS.PRODUTOS()}`)).data;
}

export function useBuscarProdutos(param?: UseBuscarProdutos) {
  const queryClient = useQueryClient();
  const cache = queryClient.getQueryData([QUERY_KEY.GET_PRODUTOS]);

  const {
    data: dataProdutos,
    refetch: refetchProdutos,
    isLoading: isLoadingProdutos,
    error: errorProdutos,
  } = useQuery<ProductResponse[], AxiosError<Error>>({
    queryKey: [QUERY_KEY.GET_PRODUTOS],
    queryFn: getApiProdutos,
    enabled: !cache || param?.refreshData,
  });

  return { dataProdutos, refetchProdutos, isLoadingProdutos, errorProdutos };
}
