export interface CatalogItem {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
  featured: boolean;
  quality: string;
}

const catalog: CatalogItem[] = [
  { id: '1', title: 'Rise of the Night', category: 'Drama', description: 'A gripping city drama about ambition and survival.', duration: '42 min', premium: false, featured: true, quality: '720p' },
  { id: '2', title: 'City Pulse', category: 'News', description: 'Fast-moving stories from Cameroon and beyond.', duration: '18 min', premium: false, featured: true, quality: '480p' },
  { id: '3', title: 'Studio Sessions', category: 'Music', description: 'Live performances and creator interviews.', duration: '24 min', premium: true, featured: true, quality: '720p' },
  { id: '4', title: 'The Creator Lab', category: 'Education', description: 'How independent creators build sustainable channels.', duration: '31 min', premium: false, featured: false, quality: '480p' },
  { id: '5', title: 'Neighborhood Voices', category: 'Documentary', description: 'Stories from creators in the city and beyond.', duration: '37 min', premium: false, featured: false, quality: '720p' }
];

export function getCatalogItems() {
  return catalog;
}

export function getCatalogItemById(id: string) {
  return catalog.find((item) => item.id === id);
}
