export const COATING_DURATIONS = [6.5, 4.6, 4.9] as const;
export const COATING_LOOP_SECONDS = 16;

export function coatingStageStart(stage: number) {
  if (stage === 1) return COATING_DURATIONS[0];
  if (stage === 2) return COATING_DURATIONS[0] + COATING_DURATIONS[1];
  return 0;
}

export function coatingTiming(seconds: number) {
  const time = ((seconds % COATING_LOOP_SECONDS) + COATING_LOOP_SECONDS) % COATING_LOOP_SECONDS;
  if (time < 6.5) return { stage: 0, visualTime: time / 6.5 * 4.5, waterTime: 0 };
  if (time < 11.1) return { stage: 1, visualTime: 4.5 + (time - 6.5) / 4.6 * 2.6, waterTime: 0 };
  return { stage: 2, visualTime: 7.1 + (time - 11.1) / 4.9 * 2.9, waterTime: time - 11.1 };
}