/// <reference types="vite/client" />

declare interface ImportMetaEnv {
  readonly VITE_ENABLE_MSW?: string;
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
}
