# Database Schema

MongoDB database: `real-estate-vr`

---

## Users Collection

```javascript
{
  _id: ObjectId,
  name: String,          // required
  email: String,         // required, unique, lowercase
  password: String,      // bcrypt hashed, min 6 chars
  role: "admin" | "user", // default: "user"
  favorites: [ObjectId], // refs Property
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:** `email` (unique)

---

## Properties Collection

```javascript
{
  _id: ObjectId,
  title: String,                    // required
  description: String,              // required
  type: "apartment"|"house"|"villa"|"commercial"|"land",
  status: "available"|"sold"|"under-construction"|"reserved",
  price: Number,                    // required, min 0
  currency: String,                 // default "USD"
  location: {
    address: String,
    city: String,
    state: String,
    country: String,
    zipCode: String,
    coordinates: { lat: Number, lng: Number }
  },
  features: {
    bedrooms: Number,
    bathrooms: Number,
    area: Number,
    areaUnit: String,               // default "sqft"
    parking: Number,
    floor: Number,
    totalFloors: Number,
    yearBuilt: Number
  },
  amenities: [String],
  images: [String],                   // URLs
  floorPlan: String,
  model3dUrl: String,                 // GLB/GLTF URL
  constructionPhases: [{
    name: String,
    description: String,
    progressPercent: Number,
    plannedImage: String,
    completedImage: String,
    date: Date
  }],
  constructionProgress: Number,     // 0-100
  rooms: [{
    id: String,
    name: String,
    panoramaUrl: String,
    position: { x, y, z },
    hotspots: [{
      targetRoomId: String,
      position: { x, y, z },
      label: String
    }]
  }],
  tags: [String],
  featured: Boolean,
  createdBy: ObjectId,              // ref User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:** Text index on `title`, `description`, `location.city`; compound on `price`, `features.bedrooms`, `type`, `status`

---

## VirtualTours Collection

```javascript
{
  _id: ObjectId,
  property: ObjectId,               // ref Property, unique
  rooms: [{
    id: String,
    name: String,
    panoramaUrl: String,
    position: { x, y, z },
    hotspots: [{ targetRoomId, position, label }]
  }],
  staging: [{
    roomId: String,
    furniture: [{
      id: String,
      catalogId: String,
      name: String,
      category: String,
      position: { x, y, z },
      rotation: { x, y, z },
      scale: { x, y, z },
      color: String,
      finish: String
    }]
  }],
  defaultCameraPosition: { x, y, z },
  enableXR: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Bookings Collection

```javascript
{
  _id: ObjectId,
  property: ObjectId,               // ref Property
  user: ObjectId,                   // ref User
  type: "viewing"|"reservation"|"purchase-inquiry",
  scheduledDate: Date,
  status: "pending"|"confirmed"|"cancelled"|"completed",
  notes: String,
  contactPhone: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Inquiries Collection

```javascript
{
  _id: ObjectId,
  property: ObjectId,
  user: ObjectId,                   // optional
  name: String,
  email: String,
  phone: String,
  message: String,
  status: "new"|"responded"|"closed",
  createdAt: Date,
  updatedAt: Date
}
```

---

## Entity Relationships

```
User ──1:N──> Booking
User ──1:N──> Inquiry (optional)
User ──M:N──> Property (favorites)
User ──1:N──> Property (createdBy, admin)
Property ──1:1──> VirtualTour
Property ──1:N──> Booking
Property ──1:N──> Inquiry
```

---

## Furniture Catalog (In-Memory / API)

Not stored in MongoDB. Served via `/api/ai/furniture-catalog`.

Categories: `sofa`, `bed`, `dining-table`, `wardrobe`, `lighting`, `chair`, `desk`, `rug`, `plant`, `tv`

Each item includes: `id`, `name`, `category`, `dimensions`, `defaultColor`, `finishes[]`, `price`, `style[]`, `roomTypes[]`
