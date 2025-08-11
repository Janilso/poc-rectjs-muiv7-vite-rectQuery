import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ENVIRONMENT } from 'utils/environment';
import { Storage } from 'utils/storage';

const api = axios.create({
  baseURL: ENVIRONMENT.APIGATEWAY_URI,
});

async function createSessao() {
  try {
    Storage.setSession('data.nmIdSessao');
  } catch (error) {
    console.error(error);
  }
}

async function configHandler(config: InternalAxiosRequestConfig) {
  if (!Storage.isSession()) {
    await createSessao();
  }
  const nmIdSessao = Storage.getSession();
  config.headers['nmIdSessao'] = nmIdSessao;
  return config;
}

async function errorHandler(e: AxiosError) {
  const status = e?.response?.status;

  if (status !== 401 && status !== 403) {
    const headers = e?.response?.headers;
    if (headers?.nmidtransacao || headers?.nmIdTransacao)
      Storage.setTransaction(headers?.nmidtransacao || headers?.nmIdTransacao);
  }

  return Promise.reject(e);
}

api.interceptors.request.use(
  (config) => configHandler(config),
  (error) => errorHandler(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => errorHandler(error)
);

export default api;
