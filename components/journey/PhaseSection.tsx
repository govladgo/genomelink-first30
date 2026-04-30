import { JourneyPhase } from '@/data/steps/definitions';
import { StepCard } from './StepCard';

interface PhaseSectionProps {
  phase: JourneyPhase;
  phaseIndex: number;
  progress: number;
  isUnlocked: boolean;
  isComplete: boolean;
  getStepStatus: (stepId: string) => 'completed' | 'skipped' | 'active' | 'locked';
  onComplete: (stepId: string) => void;
  onSkip: (stepId: string) => void;
}

export function PhaseSection({
  phase, phaseIndex, progress, isUnlocked, isComplete,
  getStepStatus, onComplete, onSkip,
}: PhaseSectionProps) {
  const dayLabel = phase.dayRange[0] === phase.dayRange[1]
    ? `Day ${phase.dayRange[0]}`
    : `Days ${phase.dayRange[0]}–${phase.dayRange[1]}`;

  return (
    <div className="journey-phase" style={{ opacity: isUnlocked ? 1 : 0.5 }}>
      {/* Phase header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            width: 28, height: 28, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700,
            background: isComplete ? 'var(--gl-color-positive)' : isUnlocked ? 'var(--gl-color-primary-dark)' : 'var(--gl-color-gray-300)',
            color: '#fff',
          }}>
            {isComplete ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              phaseIndex + 1
            )}
          </span>
          <div>
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--gl-color-primary-dark)' }}>
              {phase.name}
            </span>
            <span style={{ fontSize: 12, color: 'var(--gl-color-text-muted)', marginLeft: 8 }}>
              {dayLabel}
            </span>
          </div>
        </div>
        {isUnlocked && (
          <span style={{
            fontSize: 12, fontWeight: 600,
            color: isComplete ? 'var(--gl-color-positive)' : 'var(--gl-color-secondary)',
          }}>
            {progress}%
          </span>
        )}
      </div>

      {/* Progress bar */}
      {isUnlocked && (
        <div className="gl-progress-bar" style={{ marginBottom: 14 }}>
          <div className="gl-progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      )}

      <p style={{ fontSize: 12, color: 'var(--gl-color-text-muted)', margin: '0 0 12px' }}>
        {phase.description}
      </p>

      {/* Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {phase.steps.map(step => (
          <StepCard
            key={step.id}
            step={step}
            status={getStepStatus(step.id)}
            onComplete={onComplete}
            onSkip={onSkip}
          />
        ))}
      </div>
    </div>
  );
}
