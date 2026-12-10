/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public URL of the PocketBase server that stores contact-form messages. */
  readonly VITE_POCKETBASE_URL?: string;
}
