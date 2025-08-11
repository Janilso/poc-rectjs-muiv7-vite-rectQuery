/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AMBIENTE: string;
  readonly VITE_APIGATEWAY_URI: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
