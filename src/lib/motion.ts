/**
 * Motion policy. The product loops, reveals and transitions are core to how
 * this site explains itself, so they play for everyone. Only effects that move
 * the whole view (smooth scrolling, pointer parallax, endless ripples) still
 * follow the system "reduce motion" setting; those read it directly.
 */
export function useReducedMotion() {
  return false;
}
