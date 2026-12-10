// A tiny toast bus: any code can call toast("…"); the one <Toaster> in the layout listens and shows it.
// A window event keeps callers free of React context and keeps this module out of the React tree.

/** The window event a toast travels on. */
export const TOAST_EVENT = "portfolio:toast";

export interface ToastDetail {
  message: string;
}

declare global {
  interface WindowEventMap {
    [TOAST_EVENT]: CustomEvent<ToastDetail>;
  }
}

/** Shows a short confirmation in the bottom-right corner for a few seconds (and announces it politely). */
export function toast(message: string): void {
  window.dispatchEvent(new CustomEvent<ToastDetail>(TOAST_EVENT, { detail: { message } }));
}
