import { Property } from '../models/Property';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatContext {
  propertyId?: string;
  messages: ChatMessage[];
}

const GREETINGS = ['hello', 'hi', 'hey', 'good morning', 'good afternoon'];

export const processChatMessage = async (context: ChatContext): Promise<string> => {
  const lastMessage = context.messages[context.messages.length - 1];
  if (!lastMessage || lastMessage.role !== 'user') {
    return 'How can I help you with this property today?';
  }

  const msg = lastMessage.content.toLowerCase().trim();
  let property = null;
  if (context.propertyId) {
    property = await Property.findById(context.propertyId);
  }

  if (GREETINGS.some((g) => msg.includes(g))) {
    return property
      ? `Hello! I'm your property assistant for "${property.title}". I can help with pricing, features, virtual tours, booking viewings, and staging options. What would you like to know?`
      : 'Hello! I\'m your Real Estate VR assistant. Browse properties, take virtual tours, stage rooms with furniture, or schedule a viewing. How can I help?';
  }

  if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
    if (property) {
      return `The ${property.title} is listed at ${property.currency} ${property.price.toLocaleString()}. ${property.status === 'under-construction' ? `Construction is ${property.constructionProgress}% complete.` : `Status: ${property.status}.`} Would you like to schedule a viewing or get financing information?`;
    }
    return 'Please select a property to get pricing details, or browse our listings page for available options.';
  }

  if (msg.includes('bedroom') || msg.includes('bed') || msg.includes('bathroom')) {
    if (property) {
      return `This property has ${property.features.bedrooms} bedroom(s) and ${property.features.bathrooms} bathroom(s), with ${property.features.area} ${property.features.areaUnit} of living space. ${property.amenities.length ? `Amenities include: ${property.amenities.slice(0, 5).join(', ')}.` : ''}`;
    }
    return 'Select a property to see bedroom and bathroom details.';
  }

  if (msg.includes('tour') || msg.includes('virtual') || msg.includes('3d') || msg.includes('view')) {
    if (property) {
      return `You can explore "${property.title}" with our immersive 3D virtual tour! Navigate room-to-room with 360° views, use first-person controls (WASD + mouse), and try virtual staging to furnish empty rooms. Click "Virtual Tour" on the property page to start.`;
    }
    return 'Our platform offers 360° virtual tours with room-to-room navigation, zoom, pan, and first-person controls. Visit any property detail page and click "Virtual Tour".';
  }

  if (msg.includes('stage') || msg.includes('furniture') || msg.includes('furnish')) {
    return 'Our Virtual Staging feature lets you drag-and-drop furniture into empty rooms. Choose from categories like Sofa, Bed, Dining Table, Wardrobe, and Lighting. You can customize colors and finishes, and get AI-powered furniture recommendations based on room type and style!';
  }

  if (msg.includes('book') || msg.includes('schedule') || msg.includes('viewing') || msg.includes('visit')) {
    return 'To schedule a viewing, use the Booking form on the property page. Choose your preferred date and time for an in-person or virtual viewing. Our team will confirm within 24 hours.';
  }

  if (msg.includes('construction') || msg.includes('progress') || msg.includes('timeline')) {
    if (property && property.status === 'under-construction') {
      const phases = property.constructionPhases.map((p) => `${p.name} (${p.progressPercent}%)`).join(', ');
      return `"${property.title}" is ${property.constructionProgress}% complete. Construction phases: ${phases}. Use the timeline slider on the property page to compare planned vs completed views.`;
    }
    return 'For under-construction properties, we provide a timeline slider showing each construction phase with planned vs completed visual comparisons.';
  }

  if (msg.includes('location') || msg.includes('address') || msg.includes('where')) {
    if (property) {
      return `Located at ${property.location.address}, ${property.location.city}, ${property.location.state} ${property.location.zipCode}, ${property.location.country}.`;
    }
    return 'Select a property to see its location details.';
  }

  if (msg.includes('recommend') || msg.includes('similar')) {
    return 'Check the "Similar Properties" section at the bottom of any property page for AI-curated recommendations based on type, location, and price range.';
  }

  if (msg.includes('ar') || msg.includes('vr') || msg.includes('headset')) {
    return 'Our platform is built with future AR/VR support in mind! WebXR integration is available for compatible devices including Meta Quest and Apple Vision Pro. Enable XR mode in the virtual tour settings when using a supported headset.';
  }

  if (property) {
    return `Regarding "${property.title}": ${property.description.slice(0, 200)}... Feel free to ask about pricing, features, virtual tours, staging, or booking a viewing!`;
  }

  return 'I can help with property details, pricing, virtual tours, virtual staging, construction progress, bookings, and recommendations. What would you like to know?';
};
