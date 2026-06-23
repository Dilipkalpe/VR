import mongoose, { Document, Schema } from 'mongoose';

export interface IConstructionPhase {
  name: string;
  description: string;
  progressPercent: number;
  plannedImage?: string;
  completedImage?: string;
  date?: Date;
}

export interface IRoom {
  id: string;
  name: string;
  panoramaUrl?: string;
  position: { x: number; y: number; z: number };
  hotspots: {
    targetRoomId: string;
    position: { x: number; y: number; z: number };
    label: string;
  }[];
}

export interface IProperty extends Document {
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
  constructionPhases: IConstructionPhase[];
  constructionProgress: number;
  rooms: IRoom[];
  tags: string[];
  featured: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const propertySchema = new Schema<IProperty>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    type: { type: String, enum: ['apartment', 'house', 'villa', 'commercial', 'land'], required: true },
    status: {
      type: String,
      enum: ['available', 'sold', 'under-construction', 'reserved'],
      default: 'available',
    },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    location: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      zipCode: { type: String, required: true },
      coordinates: { lat: Number, lng: Number },
    },
    features: {
      bedrooms: { type: Number, default: 0 },
      bathrooms: { type: Number, default: 0 },
      area: { type: Number, required: true },
      areaUnit: { type: String, default: 'sqft' },
      parking: { type: Number, default: 0 },
      floor: Number,
      totalFloors: Number,
      yearBuilt: Number,
    },
    amenities: [String],
    images: [String],
    floorPlan: String,
    model3dUrl: String,
    constructionPhases: [
      {
        name: String,
        description: String,
        progressPercent: Number,
        plannedImage: String,
        completedImage: String,
        date: Date,
      },
    ],
    constructionProgress: { type: Number, default: 0, min: 0, max: 100 },
    rooms: [
      {
        id: String,
        name: String,
        panoramaUrl: String,
        position: { x: Number, y: Number, z: Number },
        hotspots: [
          {
            targetRoomId: String,
            position: { x: Number, y: Number, z: Number },
            label: String,
          },
        ],
      },
    ],
    tags: [String],
    featured: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

propertySchema.index({ title: 'text', description: 'text', 'location.city': 'text' });
propertySchema.index({ price: 1, 'features.bedrooms': 1, type: 1, status: 1 });

export const Property = mongoose.model<IProperty>('Property', propertySchema);
