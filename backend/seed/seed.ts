import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../src/models/User';
import { Property } from '../src/models/Property';
import { VirtualTour } from '../src/models/VirtualTour';
import { hashPassword } from '../src/services/authService';

dotenv.config();

const SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cd7a?w=800',
];

const CONSTRUCTION_PHASES = [
  { name: 'Foundation', description: 'Site preparation and foundation work', progressPercent: 100, plannedImage: SAMPLE_IMAGES[0], completedImage: SAMPLE_IMAGES[0] },
  { name: 'Structure', description: 'Framing and structural elements', progressPercent: 100, plannedImage: SAMPLE_IMAGES[1], completedImage: SAMPLE_IMAGES[1] },
  { name: 'MEP Installation', description: 'Mechanical, electrical, and plumbing', progressPercent: 75, plannedImage: SAMPLE_IMAGES[2], completedImage: SAMPLE_IMAGES[3] },
  { name: 'Interior Finishing', description: 'Drywall, flooring, and fixtures', progressPercent: 40, plannedImage: SAMPLE_IMAGES[3], completedImage: SAMPLE_IMAGES[4] },
  { name: 'Final Touches', description: 'Landscaping and final inspections', progressPercent: 10, plannedImage: SAMPLE_IMAGES[4], completedImage: SAMPLE_IMAGES[0] },
];

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/real-estate-vr';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  await Promise.all([User.deleteMany({}), Property.deleteMany({}), VirtualTour.deleteMany({})]);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@realestatevr.com',
    password: await hashPassword('admin123'),
    role: 'admin',
  });

  const user = await User.create({
    name: 'John Doe',
    email: 'user@example.com',
    password: await hashPassword('user123'),
    role: 'user',
  });

  const properties = [
    {
      title: 'Skyline Luxury Penthouse',
      description: 'Experience breathtaking city views from this stunning penthouse featuring floor-to-ceiling windows, smart home automation, and a private rooftop terrace. Located in the heart of downtown with premium finishes throughout.',
      type: 'apartment' as const,
      status: 'available' as const,
      price: 2500000,
      currency: 'USD',
      location: { address: '100 Skyline Blvd, Unit 4501', city: 'New York', state: 'NY', country: 'USA', zipCode: '10001', coordinates: { lat: 40.758, lng: -73.9855 } },
      features: { bedrooms: 3, bathrooms: 3, area: 3200, areaUnit: 'sqft', parking: 2, floor: 45, totalFloors: 50, yearBuilt: 2023 },
      amenities: ['Rooftop Terrace', 'Smart Home', 'Concierge', 'Gym', 'Pool', 'Wine Cellar'],
      images: SAMPLE_IMAGES,
      constructionPhases: [],
      constructionProgress: 100,
      rooms: [
        { id: 'living-room', name: 'Living Room', position: { x: 0, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'bedroom', position: { x: 4, y: 0, z: 0 }, label: 'Master Bedroom' }, { targetRoomId: 'kitchen', position: { x: 0, y: 0, z: 4 }, label: 'Kitchen' }] },
        { id: 'bedroom', name: 'Master Bedroom', position: { x: 6, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'living-room', position: { x: -4, y: 0, z: 0 }, label: 'Living Room' }] },
        { id: 'kitchen', name: 'Gourmet Kitchen', position: { x: 0, y: 0, z: 6 }, hotspots: [{ targetRoomId: 'living-room', position: { x: 0, y: 0, z: -4 }, label: 'Living Room' }] },
      ],
      tags: ['luxury', 'penthouse', 'downtown'],
      featured: true,
      createdBy: admin._id,
    },
    {
      title: 'Modern Family Villa',
      description: 'Spacious 4-bedroom villa with open-plan living, landscaped garden, and double garage. Perfect for families seeking comfort and style in a quiet suburban neighborhood.',
      type: 'villa' as const,
      status: 'available' as const,
      price: 875000,
      currency: 'USD',
      location: { address: '42 Oakwood Drive', city: 'Austin', state: 'TX', country: 'USA', zipCode: '78701', coordinates: { lat: 30.2672, lng: -97.7431 } },
      features: { bedrooms: 4, bathrooms: 3, area: 2800, areaUnit: 'sqft', parking: 2, yearBuilt: 2021 },
      amenities: ['Garden', 'Double Garage', 'Smart Thermostat', 'Solar Panels', 'Home Office'],
      images: SAMPLE_IMAGES.slice(1),
      constructionPhases: [],
      constructionProgress: 100,
      rooms: [
        { id: 'living-room', name: 'Living Room', position: { x: 0, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'bedroom', position: { x: 5, y: 0, z: 0 }, label: 'Bedroom' }] },
        { id: 'bedroom', name: 'Primary Bedroom', position: { x: 7, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'living-room', position: { x: -5, y: 0, z: 0 }, label: 'Living Room' }] },
      ],
      tags: ['family', 'suburban', 'garden'],
      featured: true,
      createdBy: admin._id,
    },
    {
      title: 'Harbor View Residences - Tower B',
      description: 'Premium waterfront development currently under construction. Reserve your unit now and watch progress through our interactive construction timeline. Expected completion Q4 2026.',
      type: 'apartment' as const,
      status: 'under-construction' as const,
      price: 650000,
      currency: 'USD',
      location: { address: '500 Harbor Way', city: 'Miami', state: 'FL', country: 'USA', zipCode: '33131', coordinates: { lat: 25.7617, lng: -80.1918 } },
      features: { bedrooms: 2, bathrooms: 2, area: 1450, areaUnit: 'sqft', parking: 1, floor: 12, totalFloors: 30 },
      amenities: ['Waterfront', 'Marina Access', 'Infinity Pool', 'Co-working Space'],
      images: SAMPLE_IMAGES,
      constructionPhases: CONSTRUCTION_PHASES,
      constructionProgress: 65,
      rooms: [
        { id: 'living-room', name: 'Living Area (Planned)', position: { x: 0, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'bedroom', position: { x: 3, y: 0, z: 0 }, label: 'Bedroom' }] },
        { id: 'bedroom', name: 'Bedroom (Planned)', position: { x: 5, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'living-room', position: { x: -3, y: 0, z: 0 }, label: 'Living Area' }] },
      ],
      tags: ['waterfront', 'under-construction', 'investment'],
      featured: true,
      createdBy: admin._id,
    },
    {
      title: 'Downtown Studio Loft',
      description: 'Compact yet stylish studio loft ideal for young professionals. High ceilings, exposed brick, and walking distance to cafes, transit, and nightlife.',
      type: 'apartment' as const,
      status: 'available' as const,
      price: 320000,
      currency: 'USD',
      location: { address: '88 Industrial Ave, Unit 3B', city: 'Chicago', state: 'IL', country: 'USA', zipCode: '60607', coordinates: { lat: 41.8781, lng: -87.6298 } },
      features: { bedrooms: 0, bathrooms: 1, area: 650, areaUnit: 'sqft', parking: 0, floor: 3, totalFloors: 6, yearBuilt: 2019 },
      amenities: ['Exposed Brick', 'High Ceilings', 'In-unit Laundry'],
      images: SAMPLE_IMAGES.slice(2),
      constructionPhases: [],
      constructionProgress: 100,
      rooms: [{ id: 'studio', name: 'Studio Loft', position: { x: 0, y: 0, z: 0 }, hotspots: [] }],
      tags: ['studio', 'loft', 'urban'],
      featured: false,
      createdBy: admin._id,
    },
    {
      title: 'Greenfield Estate',
      description: 'Magnificent 5-bedroom estate on 2 acres with pool, tennis court, and guest house. Timeless architecture meets modern luxury in an exclusive gated community.',
      type: 'house' as const,
      status: 'reserved' as const,
      price: 4200000,
      currency: 'USD',
      location: { address: '1 Greenfield Lane', city: 'Los Angeles', state: 'CA', country: 'USA', zipCode: '90210', coordinates: { lat: 34.0901, lng: -118.4065 } },
      features: { bedrooms: 5, bathrooms: 6, area: 6500, areaUnit: 'sqft', parking: 4, yearBuilt: 2020 },
      amenities: ['Pool', 'Tennis Court', 'Guest House', 'Home Theater', 'Wine Room', 'Gated Community'],
      images: SAMPLE_IMAGES,
      constructionPhases: [],
      constructionProgress: 100,
      rooms: [
        { id: 'living-room', name: 'Grand Living Room', position: { x: 0, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'bedroom', position: { x: 8, y: 0, z: 0 }, label: 'Master Suite' }] },
        { id: 'bedroom', name: 'Master Suite', position: { x: 10, y: 0, z: 0 }, hotspots: [{ targetRoomId: 'living-room', position: { x: -8, y: 0, z: 0 }, label: 'Living Room' }] },
      ],
      tags: ['estate', 'luxury', 'gated'],
      featured: true,
      createdBy: admin._id,
    },
    {
      title: 'Riverside Commercial Space',
      description: 'Prime commercial retail space with high foot traffic near the riverside promenade. Ideal for boutique shops, restaurants, or professional offices.',
      type: 'commercial' as const,
      status: 'available' as const,
      price: 1100000,
      currency: 'USD',
      location: { address: '200 River Road, Suite 1', city: 'Portland', state: 'OR', country: 'USA', zipCode: '97201', coordinates: { lat: 45.5152, lng: -122.6784 } },
      features: { bedrooms: 0, bathrooms: 2, area: 3500, areaUnit: 'sqft', parking: 10 },
      amenities: ['High Foot Traffic', 'Riverside View', 'Loading Dock', 'HVAC'],
      images: SAMPLE_IMAGES.slice(3),
      constructionPhases: [],
      constructionProgress: 100,
      rooms: [{ id: 'main-floor', name: 'Main Floor', position: { x: 0, y: 0, z: 0 }, hotspots: [] }],
      tags: ['commercial', 'retail', 'riverside'],
      featured: false,
      createdBy: admin._id,
    },
  ];

  const createdProperties = await Property.insertMany(properties);

  for (const prop of createdProperties) {
    await VirtualTour.create({
      property: prop._id,
      rooms: prop.rooms.map((r) => ({
        ...r,
        panoramaUrl: '',
      })),
      staging: prop.rooms.map((r) => ({ roomId: r.id, furniture: [] })),
      defaultCameraPosition: { x: 0, y: 1.6, z: 0 },
      enableXR: true,
    });
  }

  user.favorites.push(createdProperties[0]._id, createdProperties[1]._id);
  await user.save();

  console.log('Seed completed!');
  console.log('Admin: admin@realestatevr.com / admin123');
  console.log('User:  user@example.com / user123');
  console.log(`Created ${createdProperties.length} properties`);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
