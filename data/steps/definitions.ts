export interface JourneyPhase {
  id: string;
  name: string;
  dayRange: [number, number];
  description: string;
  steps: JourneyStep[];
}

export interface JourneyStep {
  id: string;
  title: string;
  description: string;
  toolLink?: { app: string; label: string; };
  estimatedMinutes: number;
}

export const JOURNEY_PHASES: JourneyPhase[] = [
  {
    id: 'orient',
    name: 'Orient',
    dayRange: [1, 1],
    description: 'Get familiar with your closest matches.',
    steps: [
      { id: 'orient-1', title: 'Review your top 10 matches', description: 'Look at your 10 closest matches by shared cM. Tag any you already recognize from family.', estimatedMinutes: 15 },
      { id: 'orient-2', title: 'Identify known relatives', description: 'Mark matches you can identify as known family members. These become your starting seeds.', estimatedMinutes: 10 },
    ],
  },
  {
    id: 'triage',
    name: 'Triage',
    dayRange: [2, 3],
    description: 'Prioritize which matches to investigate first.',
    steps: [
      { id: 'triage-1', title: 'Run match triage on top 30', description: 'Use the Match Triage tool to sort your closest 30 matches by research priority.', toolLink: { app: 'match-triage', label: 'Open Match Triage' }, estimatedMinutes: 20 },
      { id: 'triage-2', title: 'Flag high-priority matches', description: 'Star matches that share surnames, have public trees, or share large segments.', estimatedMinutes: 15 },
    ],
  },
  {
    id: 'cluster',
    name: 'Cluster',
    dayRange: [4, 7],
    description: 'Group related matches into clusters.',
    steps: [
      { id: 'cluster-1', title: 'Run auto-clustering', description: 'Use Custom Cluster to automatically group matches by shared segment overlap.', toolLink: { app: 'custom-cluster', label: 'Open Custom Cluster' }, estimatedMinutes: 10 },
      { id: 'cluster-2', title: 'Label your clusters', description: 'Name each cluster based on the known matches within it (e.g., "Mom\'s side - Romanov").', estimatedMinutes: 20 },
      { id: 'cluster-3', title: 'Explore cluster relationships', description: 'Look for matches that appear in multiple clusters — they may be bridges between family lines.', estimatedMinutes: 15 },
    ],
  },
  {
    id: 'lineage',
    name: 'Side the Tree',
    dayRange: [8, 10],
    description: 'Assign maternal vs paternal lineage.',
    steps: [
      { id: 'lineage-1', title: 'Tag your known seeds', description: 'Assign maternal or paternal to matches you know for certain (e.g., mother\'s cousin).', estimatedMinutes: 10 },
      { id: 'lineage-2', title: 'Run lineage propagation', description: 'Use the Lineage Wizard to automatically propagate lineage tags across your match network.', toolLink: { app: 'lineage-wizard', label: 'Open Lineage Wizard' }, estimatedMinutes: 15 },
    ],
  },
  {
    id: 'hypothesis',
    name: 'Hypothesize',
    dayRange: [11, 20],
    description: 'Build relationship predictions.',
    steps: [
      { id: 'hyp-1', title: 'Check relationship predictions', description: 'Use the cM Predictor to estimate the likely relationship for your top matches.', toolLink: { app: 'cm-predictor', label: 'Open cM Predictor' }, estimatedMinutes: 15 },
      { id: 'hyp-2', title: 'Get AI match explanations', description: 'Use the AI Match Explainer to get narrative summaries of your most important matches.', toolLink: { app: 'match-explainer', label: 'Open Match Explainer' }, estimatedMinutes: 20 },
      { id: 'hyp-3', title: 'Document your hypotheses', description: 'Write down 2-3 specific relationship theories based on DNA evidence and surname overlap.', estimatedMinutes: 30 },
    ],
  },
  {
    id: 'outreach',
    name: 'Reach Out',
    dayRange: [21, 30],
    description: 'Contact matches and generate your Day-30 Brief.',
    steps: [
      { id: 'outreach-1', title: 'Draft introduction messages', description: 'Write short, friendly messages to your top 5 matches. Mention specific shared data to show you\'ve done your research.', estimatedMinutes: 30 },
      { id: 'outreach-2', title: 'Generate your Day-30 Brief', description: 'Get an AI-generated summary of your entire 30-day research journey, including hypotheses, key discoveries, and next steps.', estimatedMinutes: 5 },
    ],
  },
];
