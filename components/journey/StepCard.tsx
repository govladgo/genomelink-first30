import { JourneyStep } from '@/data/steps/definitions';
import { ToolLink } from './ToolLink';

interface StepCardProps {
  step: JourneyStep;
  status: 'completed' | 'skipped' | 'active' | 'locked';
  onComplete: (stepId: string) => void;
  onSkip: (stepId: string) => void;
}

export function StepCard({ step, status, onComplete, onSkip }: StepCardProps) {
  const cardClass = status === 'completed' ? 'step-card step-card--completed'
    : status === 'active' ? 'step-card step-card--active'
    : status === 'locked' ? 'step-card step-card--locked'
    : 'step-card';

  return (
    <div className={cardClass}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {/* Status icon */}
        <div style={{
          width: 24, height: 24, borderRadius: '50%', flexShrink: 0, marginTop: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: status === 'completed' ? 'var(--gl-color-positive)'
            : status === 'skipped' ? 'var(--gl-color-gray-300)'
            : status === 'active' ? 'var(--gl-color-secondary)'
            : 'var(--gl-color-gray-200)',
          color: status === 'locked' ? 'var(--gl-color-text-muted)' : '#fff',
        }}>
          {status === 'completed' ? (
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : status === 'skipped' ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : status === 'locked' ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <rect x="2" y="4.5" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1" />
              <path d="M3.5 4.5V3C3.5 1.9 4.4 1 5.5 1C6.6 1 7.5 1.9 7.5 3V4.5" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          ) : (
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
          )}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span style={{
              fontSize: 14, fontWeight: 600,
              color: status === 'locked' ? 'var(--gl-color-text-muted)' : 'var(--gl-color-primary-dark)',
              textDecoration: status === 'skipped' ? 'line-through' : 'none',
            }}>
              {step.title}
            </span>
            <span style={{ fontSize: 11, color: 'var(--gl-color-text-muted)', whiteSpace: 'nowrap' }}>
              ~{step.estimatedMinutes} min
            </span>
          </div>
          <p style={{
            fontSize: 12, color: 'var(--gl-color-text-secondary)', margin: '4px 0 0',
            lineHeight: 1.4,
          }}>
            {step.description}
          </p>

          {/* Actions for active steps */}
          {status === 'active' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
              {step.toolLink && (
                <ToolLink app={step.toolLink.app} label={step.toolLink.label} stepId={step.id} />
              )}
              <button
                onClick={() => onComplete(step.id)}
                className="gl-btn gl-btn--primary"
                style={{ padding: '6px 14px', fontSize: 12 }}
              >
                Mark Complete
              </button>
              <button
                onClick={() => onSkip(step.id)}
                className="gl-btn gl-btn--secondary"
                style={{ padding: '6px 14px', fontSize: 12 }}
              >
                Skip
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
