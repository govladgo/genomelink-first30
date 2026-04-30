import { DNAMatch } from '../types';

const AVATAR_COLORS: Record<string, string> = {
  A: '#FF6B6B', B: '#4ECDC4', C: '#45B7D1', D: '#96CEB4',
  E: '#FFEAA7', F: '#DDA0DD', G: '#98D8C8', H: '#F7DC6F',
  I: '#BB8FCE', J: '#85C1E9', K: '#F0B27A', L: '#AED6F1',
  M: '#D5A6BD', N: '#A3E4D7', O: '#F5CBA7', P: '#AEB6BF',
  Q: '#D2B4DE', R: '#A9DFBF', S: '#FAD7A0', T: '#A9CCE3',
  U: '#D7BDE2', V: '#A2D9CE', W: '#F9E79F', X: '#ABEBC6',
  Y: '#F5B7B1', Z: '#D6DBDF',
};

function getAvatarColor(name: string): string {
  const letter = name.charAt(0).toUpperCase();
  return AVATAR_COLORS[letter] || '#AEB6BF';
}

function getInitials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatRelationship(cM: number): string {
  if (cM > 3400) return 'Self';
  if (cM > 2200) return 'Full Sibling';
  if (cM > 1500) return 'Grandparent';
  if (cM > 1000) return 'Uncle/Aunt';
  if (cM > 500) return '1st Cousin';
  if (cM > 200) return '2nd Cousin';
  if (cM > 90) return '3rd Cousin';
  if (cM > 40) return '4th Cousin';
  if (cM > 20) return '5th Cousin';
  if (cM > 10) return '6th Cousin Once Removed';
  return '6th Cousin or Beyond';
}

function makeMatch(
  id: string, name: string, sharedCM: number,
  source: DNAMatch['source'],
  opts: Partial<DNAMatch> = {}
): DNAMatch {
  return {
    id, name, sharedCM,
    sharedPercentage: +(sharedCM / 7082.58 * 100).toFixed(2),
    relationship: formatRelationship(sharedCM),
    source,
    profileType: 'open',
    isNew: false,
    segments: [],
    tags: [],
    avatarColor: getAvatarColor(name),
    initials: getInitials(name),
    ...opts,
  };
}

export const mockMatches: DNAMatch[] = [
  makeMatch('MP1122867', 'Alex Romanov', 65.3, 'gedmatch', {
    lineage: 'maternal',
    sharedSurnames: ['Romanov', 'Petrov', 'Ivanova', 'Sokolova', 'Morozova'],
    ancestryComposition: [
      { region: 'Eastern European', percentage: 42 },
      { region: 'Ashkenazi Jewish', percentage: 18 },
      { region: 'Scandinavian', percentage: 8 },
    ],
    endogamyScore: 0.23,
    sharedTraits: 43,
    dissimilarTraits: 60,
    segments: [
      { chromosome: 2, startBp: 85000000, endBp: 97000000, cM: 12.1, snps: 950, isTriangulated: true, clusterId: 2 },
      { chromosome: 4, startBp: 84000000, endBp: 92000000, cM: 8.2, snps: 640, isTriangulated: true, clusterId: 2 },
      { chromosome: 10, startBp: 48000000, endBp: 60000000, cM: 11.5, snps: 900, isTriangulated: true, clusterId: 2 },
      { chromosome: 11, startBp: 94000000, endBp: 106000000, cM: 11.8, snps: 920, isTriangulated: true, clusterId: 2 },
      { chromosome: 16, startBp: 28000000, endBp: 40000000, cM: 10.5, snps: 820, isTriangulated: true, clusterId: 3 },
      { chromosome: 22, startBp: 18000000, endBp: 32000000, cM: 11.2, snps: 870, isTriangulated: true, clusterId: 2 },
    ],
  }),
  makeMatch('RV8404118', 'Sarah Romanov', 62.8, 'gedmatch', {
    lineage: 'maternal',
    sharedSurnames: ['Romanov', 'Petrov', 'Morozova', 'Bell'],
    ancestryComposition: [
      { region: 'Eastern European', percentage: 38 },
      { region: 'Ashkenazi Jewish', percentage: 15 },
      { region: 'Scottish', percentage: 11 },
    ],
    endogamyScore: 0.19,
    sharedTraits: 38,
    dissimilarTraits: 55,
    segments: [
      { chromosome: 2, startBp: 86000000, endBp: 96000000, cM: 10.8, snps: 840, isTriangulated: true, clusterId: 2 },
      { chromosome: 4, startBp: 83000000, endBp: 91000000, cM: 7.8, snps: 610, isTriangulated: true, clusterId: 2 },
      { chromosome: 10, startBp: 49000000, endBp: 59000000, cM: 10.2, snps: 800, isTriangulated: true, clusterId: 2 },
      { chromosome: 11, startBp: 95000000, endBp: 105000000, cM: 9.8, snps: 760, isTriangulated: true, clusterId: 2 },
      { chromosome: 14, startBp: 64000000, endBp: 74000000, cM: 10.4, snps: 810, isTriangulated: true, clusterId: 3 },
      { chromosome: 22, startBp: 19000000, endBp: 33000000, cM: 13.8, snps: 1070, isTriangulated: true, clusterId: 2 },
    ],
  }),
  makeMatch('GA6180050', 'Marta', 57.7, 'gedmatch', {
    lineage: 'unassigned',
    sharedSurnames: ['Sokolova', 'Ivanova'],
    ancestryComposition: [
      { region: 'Eastern European', percentage: 55 },
      { region: 'Baltic', percentage: 12 },
    ],
    endogamyScore: 0.08,
    sharedTraits: 29,
    dissimilarTraits: 48,
    segments: [
      { chromosome: 2, startBp: 88000000, endBp: 95100000, cM: 7.1, snps: 530, isTriangulated: true, clusterId: 2 },
      { chromosome: 4, startBp: 155000000, endBp: 162300000, cM: 7.3, snps: 555, isTriangulated: false },
      { chromosome: 7, startBp: 100000000, endBp: 107800000, cM: 7.8, snps: 610, isTriangulated: true, clusterId: 3 },
      { chromosome: 10, startBp: 50000000, endBp: 58000000, cM: 8.0, snps: 640, isTriangulated: true, clusterId: 2 },
      { chromosome: 13, startBp: 72000000, endBp: 80200000, cM: 8.2, snps: 660, isTriangulated: false },
      { chromosome: 16, startBp: 30000000, endBp: 38200000, cM: 8.2, snps: 650, isTriangulated: true, clusterId: 3 },
      { chromosome: 22, startBp: 20000000, endBp: 31100000, cM: 11.1, snps: 890, isTriangulated: true, clusterId: 2 },
    ],
  }),
  makeMatch('BD8395908', 'Michelle Featherstone', 51.6, 'gedmatch', {
    lineage: 'paternal',
    sharedSurnames: ['Featherstone', 'Bell', 'Hartmann'],
    ancestryComposition: [
      { region: 'British & Irish', percentage: 48 },
      { region: 'Germanic Europe', percentage: 22 },
      { region: 'Scandinavian', percentage: 10 },
    ],
    sharedTraits: 35,
    dissimilarTraits: 52,
    segments: [
      { chromosome: 1, startBp: 180000000, endBp: 187000000, cM: 7.0, snps: 510, isTriangulated: false },
      { chromosome: 3, startBp: 122000000, endBp: 129300000, cM: 7.3, snps: 560, isTriangulated: true, clusterId: 1 },
      { chromosome: 6, startBp: 45000000, endBp: 52300000, cM: 7.3, snps: 550, isTriangulated: false },
      { chromosome: 9, startBp: 98000000, endBp: 105600000, cM: 7.6, snps: 600, isTriangulated: true, clusterId: 1 },
      { chromosome: 14, startBp: 66000000, endBp: 76000000, cM: 10.0, snps: 810, isTriangulated: true, clusterId: 3 },
      { chromosome: 19, startBp: 12000000, endBp: 24400000, cM: 12.4, snps: 980, isTriangulated: true, clusterId: 1 },
    ],
  }),
  makeMatch('MY3994172', 'Nikolai Petrov', 58.1, 'gedmatch', {
    lineage: 'maternal',
    sharedSurnames: ['Petrov', 'Romanov', 'Sokolova'],
    ancestryComposition: [
      { region: 'Eastern European', percentage: 62 },
      { region: 'Ashkenazi Jewish', percentage: 10 },
    ],
    endogamyScore: 0.15,
    sharedTraits: 31,
    dissimilarTraits: 44,
    segments: [
      { chromosome: 5, startBp: 53000000, endBp: 64000000, cM: 10.8, snps: 840, isTriangulated: true, clusterId: 3 },
      { chromosome: 7, startBp: 98000000, endBp: 109000000, cM: 9.8, snps: 760, isTriangulated: true, clusterId: 3 },
      { chromosome: 11, startBp: 38000000, endBp: 49000000, cM: 10.5, snps: 820, isTriangulated: true, clusterId: 3 },
      { chromosome: 15, startBp: 44000000, endBp: 56000000, cM: 11.2, snps: 870, isTriangulated: true, clusterId: 3 },
      { chromosome: 17, startBp: 24000000, endBp: 34000000, cM: 8.6, snps: 670, isTriangulated: false },
      { chromosome: 20, startBp: 14000000, endBp: 28000000, cM: 7.2, snps: 550, isTriangulated: true, clusterId: 3 },
    ],
  }),
  makeMatch('AA6944936', 'James T Morrow', 45.9, 'gedmatch', {
    lineage: 'paternal',
    sharedSurnames: ['Morrow', 'Bell'],
    ancestryComposition: [
      { region: 'British & Irish', percentage: 55 },
      { region: 'Germanic Europe', percentage: 18 },
    ],
    sharedTraits: 22,
    dissimilarTraits: 41,
    segments: [
      { chromosome: 3, startBp: 42000000, endBp: 49500000, cM: 7.5, snps: 612, isTriangulated: false },
      { chromosome: 5, startBp: 118000000, endBp: 125700000, cM: 7.7, snps: 580, isTriangulated: true, clusterId: 1 },
      { chromosome: 8, startBp: 62000000, endBp: 71200000, cM: 9.2, snps: 720, isTriangulated: true, clusterId: 1 },
      { chromosome: 12, startBp: 88000000, endBp: 98300000, cM: 10.3, snps: 830, isTriangulated: true, clusterId: 2 },
      { chromosome: 18, startBp: 22000000, endBp: 33300000, cM: 11.3, snps: 910, isTriangulated: false },
    ],
  }),
  makeMatch('m1', 'Incognito Otter', 22.9, '23andme', {
    lineage: 'unassigned',
    isNew: true,
    sharedSurnames: [],
    ancestryComposition: [
      { region: 'Northern European', percentage: 40 },
      { region: 'Eastern European', percentage: 25 },
    ],
    sharedTraits: 15,
    dissimilarTraits: 38,
    segments: [
      { chromosome: 3, startBp: 55000000, endBp: 65000000, cM: 10.2, snps: 780, isTriangulated: false },
      { chromosome: 9, startBp: 72000000, endBp: 82000000, cM: 8.5, snps: 640, isTriangulated: true, clusterId: 5 },
      { chromosome: 21, startBp: 20000000, endBp: 26000000, cM: 4.2, snps: 310, isTriangulated: false },
    ],
  }),
  makeMatch('m3', 'Anastasiya', 15.72, '23andme', {
    lineage: 'unassigned',
    birthYear: '1980-1990',
    location: 'Russia',
    sharedSurnames: ['Ivanova'],
    ancestryComposition: [
      { region: 'Eastern European', percentage: 70 },
      { region: 'Central Asian', percentage: 8 },
    ],
    segments: [
      { chromosome: 3, startBp: 58000000, endBp: 66000000, cM: 8.3, snps: 630, isTriangulated: false },
      { chromosome: 9, startBp: 74000000, endBp: 82000000, cM: 7.4, snps: 560, isTriangulated: true, clusterId: 5 },
    ],
  }),
];

export function getMatchById(id: string): DNAMatch | undefined {
  return mockMatches.find(function(m) { return m.id === id; });
}
