import { Property, IProperty } from '../models/Property';

interface PropertyFilters {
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

export const getProperties = async (filters: PropertyFilters) => {
  const query: Record<string, unknown> = {};
  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const skip = (page - 1) * limit;

  if (filters.search) {
    query.$text = { $search: filters.search };
  }
  if (filters.type) query.type = filters.type;
  if (filters.status) query.status = filters.status;
  if (filters.city) query['location.city'] = new RegExp(filters.city, 'i');
  if (filters.featured !== undefined) query.featured = filters.featured;
  if (filters.bedrooms) query['features.bedrooms'] = { $gte: filters.bedrooms };
  if (filters.minPrice || filters.maxPrice) {
    query.price = {};
    if (filters.minPrice) (query.price as Record<string, number>).$gte = filters.minPrice;
    if (filters.maxPrice) (query.price as Record<string, number>).$lte = filters.maxPrice;
  }

  const [properties, total] = await Promise.all([
    Property.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('createdBy', 'name email'),
    Property.countDocuments(query),
  ]);

  return { properties, total, page, pages: Math.ceil(total / limit) };
};

export const getPropertyById = async (id: string): Promise<IProperty | null> => {
  return Property.findById(id).populate('createdBy', 'name email');
};

export const getRecommendations = async (propertyId: string, limit = 4) => {
  const property = await Property.findById(propertyId);
  if (!property) return [];

  return Property.find({
    _id: { $ne: propertyId },
    $or: [
      { type: property.type },
      { 'location.city': property.location.city },
      {
        price: {
          $gte: property.price * 0.7,
          $lte: property.price * 1.3,
        },
      },
    ],
  })
    .limit(limit)
    .sort({ featured: -1 });
};

export const createProperty = async (data: Partial<IProperty>, userId: string) => {
  return Property.create({ ...data, createdBy: userId });
};

export const updateProperty = async (id: string, data: Partial<IProperty>) => {
  return Property.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteProperty = async (id: string) => {
  return Property.findByIdAndDelete(id);
};
