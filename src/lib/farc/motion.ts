/** Set false to make all site motion fully static. */
export const MOTION_ENABLED = true;
export const motionIsActive = (enabled = MOTION_ENABLED, reducedMotion = false) =>
  enabled && !reducedMotion;
