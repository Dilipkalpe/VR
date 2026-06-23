export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  favorites?: string[];
}

export interface Property {
  _id: string;
  title: string;
  description: string;
  type: 'apartment' | 'house' | 'villa' | 'commercial' | 'land';
  status: 'available' | 'sold' | 'under-construction' | 'reserved';
  price: number;
  currency: string;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    coordinates?: { lat: number; lng: number };
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;
    areaUnit: string;
    parking: number;
    floor?: number;
    totalFloors?: number;
    yearBuilt?: number;
  };
  amenities: string[];
  images: string[];
  floorPlan?: string;
  model3dUrl?: string;
  constructionPhases: ConstructionPhase[];
  constructionProgress: number;
  rooms: Room[];
  tags: string[];
  featured: boolean;
  createdAt: string;
}

export interface ConstructionPhase {
  name: string;
  description: string;
  progressPercent: number;
  plannedImage?: string;
  completedImage?: string;
  date?: string;
}

export interface Room {
  id: string;
  name: string;
  panoramaUrl?: string;
  position: { x: number; y: number; z: number };
  hotspots: Hotspot[];
}

export interface Hotspot {
  targetRoomId: string;
  position: { x: number; y: number; z: number };
  label: string;
}

export interface VirtualTour {
  _id: string;
  property: string;
  rooms: Room[];
  staging: StagingRoom[];
  defaultCameraPosition: { x: number; y: number; z: number };
  enableXR: boolean;
}

export interface StagingRoom {
  roomId: string;
  furniture: PlacedFurniture[];
}

export interface PlacedFurniture {
  id: string;
  catalogId: string;
  name: string;
  category: string;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  scale: { x: number; y: number; z: number };
  color: string;
  finish: string;
}

export interface FurnitureCatalogItem {
  id: string;
  name: string;
  category: string;
  dimensions: { width: number; height: number; depth: number };
  defaultColor: string;
  finishes: string[];
  price: number;
  style: string[];
  roomTypes: string[];
}

export interface Booking {
  _id: string;
  property: Property | string;
  type: 'viewing' | 'reservation' | 'purchase-inquiry';
  scheduledDate: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface PropertyFilters {
  search?: string;
  type?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  city?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
}
