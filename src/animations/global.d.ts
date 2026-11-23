export {};

declare global {
  interface Window {
    /** set by the hero intro once animation code is running (see ANIM_GATE in layout.tsx) */
    __kodoAnim?: boolean;
  }
}
