/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree form id for Omer Mail. Optional: overrides `profile.formspreeFormId` in content.ts. */
  readonly VITE_FORMSPREE_FORM_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
