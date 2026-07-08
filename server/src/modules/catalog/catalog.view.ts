export interface CatalogItemViewModel {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
  featured: boolean;
  quality: string;
}

export function toCatalogItemViewModel(item: {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
  featured: boolean;
  quality: string;
}): CatalogItemViewModel {
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    duration: item.duration,
    premium: item.premium,
    featured: item.featured,
    quality: item.quality
  };
}

export function toCatalogItemList(items: any[]): CatalogItemViewModel[] {
  return items.map(toCatalogItemViewModel);
}