import { create } from 'zustand';
import type { PlacedFurniture, FurnitureCatalogItem } from '../types';

interface StagingState {
  furniture: PlacedFurniture[];
  selectedId: string | null;
  catalog: FurnitureCatalogItem[];
  dragItem: FurnitureCatalogItem | null;
  setCatalog: (catalog: FurnitureCatalogItem[]) => void;
  addFurniture: (item: FurnitureCatalogItem, position?: { x: number; y: number; z: number }) => void;
  removeFurniture: (id: string) => void;
  updateFurniture: (id: string, updates: Partial<PlacedFurniture>) => void;
  selectFurniture: (id: string | null) => void;
  setDragItem: (item: FurnitureCatalogItem | null) => void;
  setFurniture: (furniture: PlacedFurniture[]) => void;
  clearAll: () => void;
}

export const useStagingStore = create<StagingState>((set, get) => ({
  furniture: [],
  selectedId: null,
  catalog: [],
  dragItem: null,

  setCatalog: (catalog) => set({ catalog }),

  addFurniture: (item, position = { x: 0, y: 0, z: 0 }) => {
    const placed: PlacedFurniture = {
      id: `furn-${Date.now()}`,
      catalogId: item.id,
      name: item.name,
      category: item.category,
      position,
      rotation: { x: 0, y: 0, z: 0 },
      scale: { x: 1, y: 1, z: 1 },
      color: item.defaultColor,
      finish: item.finishes[0] || 'default',
    };
    set({ furniture: [...get().furniture, placed], selectedId: placed.id });
  },

  removeFurniture: (id) =>
    set({ furniture: get().furniture.filter((f) => f.id !== id), selectedId: null }),

  updateFurniture: (id, updates) =>
    set({
      furniture: get().furniture.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    }),

  selectFurniture: (id) => set({ selectedId: id }),

  setDragItem: (item) => set({ dragItem: item }),

  setFurniture: (furniture) => set({ furniture }),

  clearAll: () => set({ furniture: [], selectedId: null }),
}));
