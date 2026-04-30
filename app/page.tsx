'use client';

import { JOURNEY_PHASES } from '@/data/steps/definitions';
import { useJourneyState } from '@/hooks/useJourneyState';
import { DayCounter } from '@/components/journey/DayCounter';
import { PhaseSection } from '@/components/journey/PhaseSection';
import { BriefPanel } from '@/components/journey/BriefPanel';

export default function HomePage() {
  const {
    state, hydrated, currentDay, overallProgress,
    completeStep, skipStep, markBriefGenerated, resetJourney,
    getPhaseProgress, isPhaseComplete, isPhaseUnlocked, getStepStatus,
  } = useJourneyState();

  if (!hydrated) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--gl-color-bg)', fontFamily: 'var(--gl-font)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
          <div style={{ fontSize: 14, color: 'var(--gl-color-text-muted)' }}>Loading...</div>
        </div>
      </div>
    );
  }

  const totalSteps = JOURNEY_PHASES.reduce((sum, p) => sum + p.steps.length, 0);
  const doneSteps = state.completedSteps.length + state.skippedSteps.length;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--gl-color-bg)',
      fontFamily: 'var(--gl-font)',
    }}>
      {/* Header */}
      <header className="no-print" style={{
        background: 'var(--gl-color-surface)',
        borderBottom: '1px solid var(--gl-color-border-light)',
        padding: '16px 24px',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: 'var(--gl-color-primary-dark)' }}>
              First 30 Days
            </h1>
            <p style={{ fontSize: 13, color: 'var(--gl-color-text-muted)', margin: '2px 0 0' }}>
              Your guided DNA match research journey
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <DayCounter currentDay={currentDay} />
            <span style={{
              padding: '4px 10px', borderRadius: 6,
              background: 'rgba(69, 130, 201, 0.1)',
              color: 'var(--gl-color-secondary)',
              fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            }}>
              BETA
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
        {/* Overall progress */}
        <div className="no-print" style={{
          background: 'var(--gl-color-surface)',
          borderRadius: 12,
          padding: '16px 20px',
          boxShadow: 'var(--gl-shadow-sm)',
          marginBottom: 20,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gl-color-primary-dark)' }}>
              Overall Progress
            </span>
            <span style={{ fontSize: 12, color: 'var(--gl-color-text-muted)' }}>
              {doneSteps} of {totalSteps} steps · {overallProgress}%
            </span>
          </div>
          <div className="gl-progress-bar">
            <div className="gl-progress-bar-fill" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>

        {/* Phases */}
        {JOURNEY_PHASES.map((phase, i) => (
          <PhaseSection
            key={phase.id}
            phase={phase}
            phaseIndex={i}
            progress={getPhaseProgress(i)}
            isUnlocked={isPhaseUnlocked(i)}
            isComplete={isPhaseComplete(i)}
            getStepStatus={getStepStatus}
            onComplete={completeStep}
            onSkip={skipStep}
          />
        ))}

        {/* Day-30 Brief */}
        <div style={{ marginTop: 20 }}>
          <BriefPanel
            briefGenerated={state.briefGenerated}
            onGenerate={markBriefGenerated}
          />
        </div>

        {/* Reset */}
        <div className="no-print" style={{ textAlign: 'center', marginTop: 32, paddingBottom: 32 }}>
          <button
            onClick={resetJourney}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 12, color: 'var(--gl-color-text-muted)',
              textDecoration: 'underline',
            }}
          >
            Reset Journey
          </button>
        </div>
      </div>
    </div>
  );
}
