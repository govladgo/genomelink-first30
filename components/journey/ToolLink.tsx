interface ToolLinkProps {
  app: string;
  label: string;
  stepId?: string;
}

const DEV_PORTS: Record<string, number> = {
  'cm-predictor': 3002,
  'custom-cluster': 3003,
  'match-triage': 3004,
  'match-explainer': 3005,
  'lineage-wizard': 3006,
};

function getToolUrl(app: string, stepId?: string): string {
  const isDev = typeof window !== 'undefined' && window.location.hostname === 'localhost';
  const port = DEV_PORTS[app];
  const base = isDev && port
    ? `http://localhost:${port}`
    : `https://genomelink-${app}.vercel.app`;
  const params = stepId ? `?from=first30&step=${stepId}` : '';
  return base + params;
}

export function ToolLink({ app, label, stepId }: ToolLinkProps) {
  return (
    <a
      href={getToolUrl(app, stepId)}
      target="_blank"
      rel="noopener noreferrer"
      className="gl-btn gl-btn--secondary"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 14px',
        fontSize: 12,
        textDecoration: 'none',
      }}
    >
      {label}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M4.5 2H2.5C1.95 2 1.5 2.45 1.5 3V9.5C1.5 10.05 1.95 10.5 2.5 10.5H9C9.55 10.5 10 10.05 10 9.5V7.5M7 2H10V5M10 2L5 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
