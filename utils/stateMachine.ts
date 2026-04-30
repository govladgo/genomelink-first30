import { JOURNEY_PHASES } from '@/data/steps/definitions';

export interface JourneyState {
  startedAt: number;
  completedSteps: string[];
  skippedSteps: string[];
  currentPhaseIndex: number;
  briefGenerated: boolean;
}

export function createInitialState(): JourneyState {
  return {
    startedAt: Date.now(),
    completedSteps: [],
    skippedSteps: [],
    currentPhaseIndex: 0,
    briefGenerated: false,
  };
}

export function getCurrentDay(startedAt: number): number {
  const msPerDay = 86400000;
  return Math.max(1, Math.floor((Date.now() - startedAt) / msPerDay) + 1);
}

export function getPhaseProgress(state: JourneyState, phaseIndex: number): number {
  const phase = JOURNEY_PHASES[phaseIndex];
  if (!phase) return 0;
  const total = phase.steps.length;
  if (total === 0) return 100;
  let done = 0;
  for (let i = 0; i < phase.steps.length; i++) {
    const sid = phase.steps[i].id;
    if (state.completedSteps.indexOf(sid) !== -1 || state.skippedSteps.indexOf(sid) !== -1) {
      done++;
    }
  }
  return Math.round((done / total) * 100);
}

export function isPhaseComplete(state: JourneyState, phaseIndex: number): boolean {
  return getPhaseProgress(state, phaseIndex) === 100;
}

export function isPhaseUnlocked(state: JourneyState, phaseIndex: number): boolean {
  if (phaseIndex === 0) return true;
  return isPhaseComplete(state, phaseIndex - 1);
}

export function isStepAccessible(state: JourneyState, stepId: string): boolean {
  for (let p = 0; p < JOURNEY_PHASES.length; p++) {
    const phase = JOURNEY_PHASES[p];
    for (let s = 0; s < phase.steps.length; s++) {
      if (phase.steps[s].id === stepId) {
        return isPhaseUnlocked(state, p);
      }
    }
  }
  return false;
}

export function getStepStatus(state: JourneyState, stepId: string): 'completed' | 'skipped' | 'active' | 'locked' {
  if (state.completedSteps.indexOf(stepId) !== -1) return 'completed';
  if (state.skippedSteps.indexOf(stepId) !== -1) return 'skipped';
  if (isStepAccessible(state, stepId)) return 'active';
  return 'locked';
}

export function getOverallProgress(state: JourneyState): number {
  let total = 0;
  let done = 0;
  for (let p = 0; p < JOURNEY_PHASES.length; p++) {
    total += JOURNEY_PHASES[p].steps.length;
    for (let s = 0; s < JOURNEY_PHASES[p].steps.length; s++) {
      const sid = JOURNEY_PHASES[p].steps[s].id;
      if (state.completedSteps.indexOf(sid) !== -1 || state.skippedSteps.indexOf(sid) !== -1) {
        done++;
      }
    }
  }
  return total === 0 ? 0 : Math.round((done / total) * 100);
}
