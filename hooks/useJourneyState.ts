'use client';
import { useState, useCallback, useEffect } from 'react';
import {
  JourneyState,
  createInitialState,
  getCurrentDay,
  getOverallProgress,
  getPhaseProgress,
  isPhaseComplete,
  isPhaseUnlocked,
  getStepStatus,
} from '@/utils/stateMachine';
import { JOURNEY_PHASES } from '@/data/steps/definitions';

const STORAGE_KEY = 'gl-first30-v1';

function loadState(): JourneyState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as JourneyState;
  } catch { /* ignore */ }
  return createInitialState();
}

function saveState(state: JourneyState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch { /* ignore */ }
}

export function useJourneyState() {
  const [state, setState] = useState<JourneyState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  const completeStep = useCallback((stepId: string) => {
    setState(prev => {
      if (prev.completedSteps.indexOf(stepId) !== -1) return prev;
      const next = {
        ...prev,
        completedSteps: [...prev.completedSteps, stepId],
        skippedSteps: prev.skippedSteps.filter(id => id !== stepId),
      };
      for (let p = 0; p < JOURNEY_PHASES.length; p++) {
        if (isPhaseComplete(next, p) && p + 1 > next.currentPhaseIndex) {
          next.currentPhaseIndex = Math.min(p + 1, JOURNEY_PHASES.length - 1);
        }
      }
      return next;
    });
  }, []);

  const skipStep = useCallback((stepId: string) => {
    setState(prev => {
      if (prev.skippedSteps.indexOf(stepId) !== -1) return prev;
      const next = {
        ...prev,
        skippedSteps: [...prev.skippedSteps, stepId],
        completedSteps: prev.completedSteps.filter(id => id !== stepId),
      };
      for (let p = 0; p < JOURNEY_PHASES.length; p++) {
        if (isPhaseComplete(next, p) && p + 1 > next.currentPhaseIndex) {
          next.currentPhaseIndex = Math.min(p + 1, JOURNEY_PHASES.length - 1);
        }
      }
      return next;
    });
  }, []);

  const markBriefGenerated = useCallback(() => {
    setState(prev => ({ ...prev, briefGenerated: true }));
  }, []);

  const resetJourney = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    saveState(fresh);
  }, []);

  const currentDay = getCurrentDay(state.startedAt);
  const overallProgress = getOverallProgress(state);

  return {
    state,
    hydrated,
    currentDay,
    overallProgress,
    completeStep,
    skipStep,
    markBriefGenerated,
    resetJourney,
    getPhaseProgress: (idx: number) => getPhaseProgress(state, idx),
    isPhaseComplete: (idx: number) => isPhaseComplete(state, idx),
    isPhaseUnlocked: (idx: number) => isPhaseUnlocked(state, idx),
    getStepStatus: (stepId: string) => getStepStatus(state, stepId),
  };
}
