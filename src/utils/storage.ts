export const SESSION_ID = 'nmIdSessao';
export const TRANSACTION_ID = 'nmIdTransacao';

const get = (key: string) => window.sessionStorage.getItem(key);

const set = (key: string, value: string) =>
  window.sessionStorage.setItem(key, value);

const clear = () => window.sessionStorage.clear();

const remove = (key: string) => window.sessionStorage.removeItem(key);

const getSession = () => get(SESSION_ID);

const setSession = (nmIdSessao: string) => set(SESSION_ID, nmIdSessao);

const isSession = () => Boolean(get(SESSION_ID));

const setTransaction = (nmIdTransacao: string) => {
  set(TRANSACTION_ID, nmIdTransacao);
};

export const Storage = {
  clear,
  remove,
  getSession,
  setSession,
  isSession,
  setTransaction,
};
