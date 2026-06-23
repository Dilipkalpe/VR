export interface FurnitureCatalogItem {
  id: string;
  name: string;
  category: 'sofa' | 'bed' | 'dining-table' | 'wardrobe' | 'lighting' | 'chair' | 'desk' | 'rug' | 'plant' | 'tv';
  dimensions: { width: number; height: number; depth: number };
  defaultColor: string;
  finishes: string[];
  price: number;
  style: string[];
  roomTypes: string[];
}

export const FURNITURE_CATALOG: FurnitureCatalogItem[] = [
  { id: 'sofa-modern-1', name: 'Modern L-Shaped Sofa', category: 'sofa', dimensions: { width: 2.4, height: 0.85, depth: 1.6 }, defaultColor: '#4A5568', finishes: ['fabric', 'leather', 'velvet'], price: 1200, style: ['modern', 'minimalist'], roomTypes: ['living-room'] },
  { id: 'sofa-classic-1', name: 'Classic Chesterfield', category: 'sofa', dimensions: { width: 2.0, height: 0.9, depth: 1.0 }, defaultColor: '#8B4513', finishes: ['leather', 'fabric'], price: 1800, style: ['classic', 'luxury'], roomTypes: ['living-room'] },
  { id: 'bed-queen-1', name: 'Queen Platform Bed', category: 'bed', dimensions: { width: 1.6, height: 0.5, depth: 2.1 }, defaultColor: '#D4A574', finishes: ['wood', 'upholstered', 'metal'], price: 900, style: ['modern', 'scandinavian'], roomTypes: ['bedroom'] },
  { id: 'bed-king-1', name: 'King Size Bed Frame', category: 'bed', dimensions: { width: 1.9, height: 0.55, depth: 2.1 }, defaultColor: '#2D3748', finishes: ['wood', 'upholstered'], price: 1400, style: ['modern', 'luxury'], roomTypes: ['bedroom'] },
  { id: 'dining-table-1', name: '6-Seat Dining Table', category: 'dining-table', dimensions: { width: 1.8, height: 0.75, depth: 0.9 }, defaultColor: '#8B7355', finishes: ['wood', 'marble', 'glass'], price: 1100, style: ['modern', 'classic'], roomTypes: ['dining-room', 'kitchen'] },
  { id: 'wardrobe-1', name: 'Sliding Wardrobe', category: 'wardrobe', dimensions: { width: 2.0, height: 2.2, depth: 0.6 }, defaultColor: '#FFFFFF', finishes: ['matte', 'gloss', 'wood-grain'], price: 1600, style: ['modern', 'minimalist'], roomTypes: ['bedroom'] },
  { id: 'light-pendant-1', name: 'Pendant Light', category: 'lighting', dimensions: { width: 0.4, height: 0.6, depth: 0.4 }, defaultColor: '#FFD700', finishes: ['brass', 'chrome', 'matte-black'], price: 250, style: ['modern', 'industrial'], roomTypes: ['living-room', 'dining-room', 'bedroom'] },
  { id: 'light-floor-1', name: 'Arc Floor Lamp', category: 'lighting', dimensions: { width: 0.3, height: 1.8, depth: 0.3 }, defaultColor: '#1A202C', finishes: ['matte-black', 'brass', 'chrome'], price: 180, style: ['modern', 'minimalist'], roomTypes: ['living-room', 'bedroom'] },
  { id: 'chair-accent-1', name: 'Accent Armchair', category: 'chair', dimensions: { width: 0.8, height: 0.9, depth: 0.85 }, defaultColor: '#E53E3E', finishes: ['fabric', 'leather', 'velvet'], price: 450, style: ['modern', 'classic'], roomTypes: ['living-room', 'bedroom'] },
  { id: 'desk-1', name: 'Home Office Desk', category: 'desk', dimensions: { width: 1.4, height: 0.75, depth: 0.7 }, defaultColor: '#4A5568', finishes: ['wood', 'metal', 'glass'], price: 550, style: ['modern', 'industrial'], roomTypes: ['office', 'bedroom'] },
  { id: 'rug-1', name: 'Area Rug 8x10', category: 'rug', dimensions: { width: 2.4, height: 0.02, depth: 3.0 }, defaultColor: '#718096', finishes: ['wool', 'synthetic', 'jute'], price: 350, style: ['modern', 'bohemian'], roomTypes: ['living-room', 'bedroom'] },
  { id: 'plant-1', name: 'Fiddle Leaf Fig', category: 'plant', dimensions: { width: 0.5, height: 1.2, depth: 0.5 }, defaultColor: '#38A169', finishes: ['natural'], price: 80, style: ['modern', 'scandinavian'], roomTypes: ['living-room', 'bedroom', 'office'] },
  { id: 'tv-stand-1', name: 'Media Console', category: 'tv', dimensions: { width: 1.8, height: 0.5, depth: 0.45 }, defaultColor: '#2D3748', finishes: ['wood', 'matte', 'gloss'], price: 400, style: ['modern', 'minimalist'], roomTypes: ['living-room'] },
];

interface RecommendationInput {
  roomType: string;
  style?: string;
  budget?: number;
  existingCategories?: string[];
  colorPreference?: string;
}

export const getFurnitureRecommendations = (input: RecommendationInput): FurnitureCatalogItem[] => {
  let items = FURNITURE_CATALOG.filter((item) => item.roomTypes.includes(input.roomType));

  if (input.style) {
    items = items.filter((item) => item.style.includes(input.style!));
  }
  if (input.budget) {
    items = items.filter((item) => item.price <= input.budget!);
  }
  if (input.existingCategories?.length) {
    items = items.filter((item) => !input.existingCategories!.includes(item.category));
  }

  const categoryPriority: Record<string, number> = {
    sofa: 10, bed: 10, 'dining-table': 9, wardrobe: 8, lighting: 7, rug: 6, chair: 5, desk: 4, tv: 4, plant: 3,
  };

  items.sort((a, b) => (categoryPriority[b.category] || 0) - (categoryPriority[a.category] || 0));

  return items.slice(0, 6).map((item) => ({
    ...item,
    defaultColor: input.colorPreference || item.defaultColor,
  }));
};

export const getCatalog = () => FURNITURE_CATALOG;

export const getCatalogByCategory = (category: string) =>
  FURNITURE_CATALOG.filter((item) => item.category === category);
