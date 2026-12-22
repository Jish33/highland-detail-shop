export const RAIN_FALL_SECONDS = 0.42;

export function waterCycle(seconds: number, phase: number) {
  const cycle = 2.2 + phase * 0.6;
  const remainder = (seconds + phase * cycle) % cycle;
  const age = remainder < 0 ? remainder + cycle : remainder;
  return {
    age,
    falling: age < RAIN_FALL_SECONDS,
    fall: Math.min(age / RAIN_FALL_SECONDS, 1),
    runoff: Math.max(0, (age - RAIN_FALL_SECONDS) / (cycle - RAIN_FALL_SECONDS)),
  };
}