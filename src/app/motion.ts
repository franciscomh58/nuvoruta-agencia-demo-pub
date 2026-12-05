/** `behavior` para scrollIntoView: instantáneo con movimiento reducido (identidad.md §11). */
export const scrollMotion = (): ScrollBehavior =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
