import mongoose, { Document, Schema } from 'mongoose';

export interface IInquiry extends Document {
  property: mongoose.Types.ObjectId;
  user?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'new' | 'responded' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

const inquirySchema = new Schema<IInquiry>(
  {
    property: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'responded', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model<IInquiry>('Inquiry', inquirySchema);
