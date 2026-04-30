import { NextResponse } from 'next/server';
import { isMockMode, getAnthropicClient } from '@/lib/claude';
import { mockBrief } from '@/data/mock/mockBrief';
import { mockMatches } from '@/data/mock/matches';

export async function POST() {
  if (isMockMode()) {
    await new Promise(r => setTimeout(r, 1200));
    return NextResponse.json({ brief: mockBrief });
  }

  try {
    const client = getAnthropicClient();

    const matchSummary = mockMatches.map(m => {
      const parts = [`${m.name}: ${m.sharedCM} cM, ${m.segments.length} segments`];
      if (m.lineage && m.lineage !== 'unassigned') parts.push(`lineage: ${m.lineage}`);
      if (m.sharedSurnames && m.sharedSurnames.length > 0) parts.push(`surnames: ${m.sharedSurnames.join(', ')}`);
      const clusters = m.segments.filter(s => s.clusterId != null).map(s => s.clusterId);
      const unique = clusters.filter((c, i) => clusters.indexOf(c) === i);
      if (unique.length > 0) parts.push(`clusters: ${unique.join(', ')}`);
      return parts.join(' | ');
    }).join('\n');

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: `You are a DNA genealogy research assistant. Generate a structured "Day-30 Brief" summarizing a user's first 30 days of DNA match research. Use markdown with ## and ### headers. Include sections: Journey Summary, Key Discoveries, Relationship Hypotheses, Recommended Next Steps, and a Statistics table. Be specific and cite actual data from the matches provided. Keep it under 600 words.`,
      messages: [
        {
          role: 'user',
          content: `Here are my DNA matches:\n\n${matchSummary}\n\nGenerate my Day-30 Brief.`,
        },
      ],
    });

    const textBlock = response.content.find(b => b.type === 'text');
    const brief = textBlock ? textBlock.text : 'No brief generated.';

    return NextResponse.json({ brief });
  } catch (err) {
    console.error('Brief generation error:', err);
    const status = err && typeof err === 'object' && 'status' in err && (err as { status: number }).status === 429 ? 429 : 502;
    return NextResponse.json(
      { error: status === 429 ? 'Rate limited. Please try again in a moment.' : 'Failed to generate brief.' },
      { status }
    );
  }
}
