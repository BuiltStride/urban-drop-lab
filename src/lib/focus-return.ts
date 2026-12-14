/**
 * Overlays opened from code (not from a Radix <Dialog.Trigger>) don't get focus
 * back on close. Call `remember()` when opening and pass `restore` to the
 * dialog content's `onCloseAutoFocus`.
 */
function createFocusReturn() {
  let el: HTMLElement | null = null;
  return {
    remember() {
      el =
        typeof document !== "undefined" && document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    },
    restore(event: Event) {
      if (el && el.isConnected && el !== document.body) {
        event.preventDefault();
        el.focus({ preventScroll: true });
      }
      el = null;
    },
  };
}

export const panelFocus = createFocusReturn();
export const bagFocus = createFocusReturn();
