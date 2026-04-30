'use client';
import { useState, useCallback } from 'react';

interface BriefPanelProps {
  briefGenerated: boolean;
  onGenerate: () => void;
}

export function BriefPanel({ briefGenerated, onGenerate }: BriefPanelProps) {
  const [brief, setBrief] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/brief', { method: 'POST' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Error ${res.status}`);
      }
      const data = await res.json();
      setBrief(data.brief);
      onGenerate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate brief.');
    } finally {
      setLoading(false);
    }
  }, [onGenerate]);

  if (!brief && !loading && !error) {
    return (
      <div style={{
        background: 'var(--gl-color-surface)',
        borderRadius: 12,
        padding: 24,
        boxShadow: 'var(--gl-shadow-sm)',
        textAlign: 'center',
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: '50%',
          background: 'rgba(255, 124, 17, 0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 12px',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke="#FF7C11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 6px', color: 'var(--gl-color-primary-dark)' }}>
          Day-30 Brief
        </h3>
        <p style={{ fontSize: 13, color: 'var(--gl-color-text-muted)', margin: '0 0 16px', lineHeight: 1.5 }}>
          Generate an AI-powered summary of your research journey, including key discoveries, relationship hypotheses, and recommended next steps.
        </p>
        <button
          onClick={handleGenerate}
          className="gl-btn gl-btn--primary"
          disabled={loading}
        >
          {briefGenerated ? 'Regenerate Brief' : 'Generate Brief'}
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{
        background: 'var(--gl-color-surface)',
        borderRadius: 12,
        padding: 32,
        boxShadow: 'var(--gl-shadow-sm)',
        textAlign: 'center',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          border: '3px solid var(--gl-color-gray-200)',
          borderTopColor: 'var(--gl-color-primary-attention)',
          animation: 'gl-pulse 1s linear infinite',
          margin: '0 auto 12px',
        }} />
        <p style={{ fontSize: 14, color: 'var(--gl-color-text-muted)' }}>
          Generating your Day-30 Brief...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        background: 'var(--gl-color-surface)',
        borderRadius: 12,
        padding: 24,
        boxShadow: 'var(--gl-shadow-sm)',
      }}>
        <div style={{
          padding: '10px 14px', borderRadius: 8, marginBottom: 16,
          background: 'rgba(213, 44, 67, 0.06)',
          border: '1px solid rgba(213, 44, 67, 0.15)',
          color: 'var(--gl-color-red)', fontSize: 13,
        }}>
          {error}
        </div>
        <button onClick={handleGenerate} className="gl-btn gl-btn--primary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={{
      background: 'var(--gl-color-surface)',
      borderRadius: 12,
      padding: 24,
      boxShadow: 'var(--gl-shadow-sm)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: 'var(--gl-color-primary-dark)' }}>
          Your Day-30 Brief
        </h3>
        <button
          onClick={() => window.print()}
          className="gl-btn gl-btn--secondary no-print"
          style={{ padding: '5px 12px', fontSize: 12 }}
        >
          Print
        </button>
      </div>
      <div
        style={{
          fontSize: 13,
          lineHeight: 1.7,
          color: 'var(--gl-color-text-primary)',
        }}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(brief!) }}
      />
    </div>
  );
}

function renderMarkdown(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h4 style="font-size:14px;font-weight:700;margin:20px 0 8px;color:#263856">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 style="font-size:16px;font-weight:700;margin:24px 0 10px;color:#263856">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\- (.+)$/gm, '<li style="margin:4px 0;padding-left:4px">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li style="margin:4px 0;padding-left:4px">$1</li>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\|(.+)\|/g, (match) => {
      const cells = match.split('|').filter(Boolean).map(c => c.trim());
      if (cells.every(c => /^-+$/.test(c))) return '';
      const tag = cells[0] === 'Metric' ? 'th' : 'td';
      return '<tr>' + cells.map(c => `<${tag} style="padding:6px 12px;border:1px solid #dce2ea;font-size:12px">${c}</${tag}>`).join('') + '</tr>';
    })
    .replace(/(<tr>[\s\S]*<\/tr>)/, '<table style="border-collapse:collapse;margin:12px 0">$1</table>');
}
