// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
    namespace App {
        interface Error {
            message: string;
            /** A key under `error.messages` in the common namespace, shown in the page's language. */
            code?: string;
        }
        // interface Locals {}
        // interface PageData {}
        interface PageState {
            guideFilters?: { platform: string; query: string };
        }
        // interface Platform {}
    }
}

export {};
