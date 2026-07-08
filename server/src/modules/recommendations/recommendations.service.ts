export interface RecommendationItem {
  id: string;
  title: string;
  reason: string;
}

const recommendations: RecommendationItem[] = [
  { id: '1', title: 'Rise of the Night', reason: 'Trending in your region' },
  { id: '3', title: 'Studio Sessions', reason: 'Most watched this week' }
];

export function getRecommendations() {
  return recommendations;
}
