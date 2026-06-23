import mongoose, { Document, Schema } from 'mongoose';

export interface IPlacedFurniture {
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

export interface IVirtualTour extends Document {
  property: mongoose.Types.ObjectId;
  rooms: {
    id: string;
    name: string;
    panoramaUrl: string;
    position: { x: number; y: number; z: number };
    hotspots: {
      targetRoomId: string;
      position: { x: number; y: number; z: number };
      label: string;
    }[];
  }[];
  staging: {
    roomId: string;
    furniture: IPlacedFurniture[];
  }[];
  defaultCameraPosition: { x: number; y: number; z: number };
  enableXR: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const virtualTourSchema = new Schema<IVirtualTour>(
  {
    property: { type: Schema.Types.ObjectId, ref: 'Property', required: true, unique: true },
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
    staging: [
      {
        roomId: String,
        furniture: [
          {
            id: String,
            catalogId: String,
            name: String,
            category: String,
            position: { x: Number, y: Number, z: Number },
            rotation: { x: Number, y: Number, z: Number },
            scale: { x: Number, y: Number, z: Number },
            color: String,
            finish: String,
          },
        ],
      },
    ],
    defaultCameraPosition: { x: { type: Number, default: 0 }, y: { type: Number, default: 1.6 }, z: { type: Number, default: 0 } },
    enableXR: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const VirtualTour = mongoose.model<IVirtualTour>('VirtualTour', virtualTourSchema);
