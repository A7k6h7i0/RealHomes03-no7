import { Agent, BlogPost, Partner, Property } from "@/types";

export const agents: Agent[] = [
  {
    id: "1",
    slug: "nathan-james",
    name: "Nathan James",
    agency: "James Estate Agents",
    email: "nathan@jamesestate.com",
    phone: "+1 (305) 555-0142",
    office: "+1 (305) 555-0100",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    listedCount: 3,
    bio: "Nathan specializes in luxury waterfront properties across Miami and Coral Gables with over 12 years of experience in South Florida real estate.",
  },
  {
    id: "2",
    slug: "melissa-william",
    name: "Melissa William",
    agency: "James Estate Agents",
    email: "melissa@jamesestate.com",
    phone: "+1 (305) 555-0188",
    office: "+1 (305) 555-0100",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    listedCount: 5,
    bio: "Melissa is known for her exceptional client service and deep knowledge of Merrick Way and surrounding neighborhoods.",
  },
  {
    id: "3",
    slug: "alice-brian",
    name: "Alice Brian",
    agency: "Alice Estate Agency",
    email: "alice@aliceestate.com",
    phone: "+1 (954) 555-0234",
    office: "+1 (954) 555-0200",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    listedCount: 5,
    bio: "Alice focuses on Hollywood Boulevard and coastal properties, helping families find their perfect Florida home.",
  },
  {
    id: "4",
    slug: "john-david",
    name: "John David",
    agency: "David Realty Group",
    email: "john@davidrealty.com",
    phone: "+1 (786) 555-0199",
    office: "+1 (786) 555-0150",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    listedCount: 6,
    bio: "John brings expertise in commercial and residential investments across the greater Miami metropolitan area.",
  },
];

export const properties: Property[] = [
  {
    id: "1",
    slug: "home-in-merrick-way",
    title: "Home in Merrick Way",
    address: "Merrick Way, Miami, FL 33134, USA",
    city: "Miami",
    price: 540000,
    status: "For Sale",
    type: "Single Family",
    bedrooms: 3,
    bathrooms: 3,
    area: 4300,
    areaUnit: "Sq Ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
    ],
    badges: ["Featured", "Hot"],
    agentId: "2",
    addedDate: "June 20, 2020",
    rating: 100,
    description:
      "Enchanting three bedroom, three bath home with spacious one bedroom, one bath cabana, in-laws quarters. Charming living area features fireplace and built-in entertainment center. Master suite includes walk-in closet and luxurious bath. Beautifully landscaped backyard with pool and patio perfect for entertaining.",
    features: ["Swimming Pool", "Fireplace", "Garage", "Central AC", "Garden", "Security System"],
  },
  {
    id: "2",
    slug: "villa-in-coral-gables",
    title: "Villa in Coral Gables",
    address: "13621 Deering Bay Drive, Coral Gables, FL",
    city: "Coral Gables",
    price: 825000,
    status: "For Sale",
    type: "Villa",
    bedrooms: 3,
    bathrooms: 3.5,
    area: 3500,
    areaUnit: "Sq Ft",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1605276374101-e40f098b8616?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop",
    ],
    agentId: "1",
    addedDate: "June 18, 2020",
    description:
      "Enjoy serenity of Deering Bay whole day from this spectacular North and South facing home. Features include impact-resistant windows, renovated kitchen with premium appliances, and expansive waterfront views.",
    features: ["Waterfront", "Renovated Kitchen", "Impact Windows", "Boat Dock", "Wine Cellar"],
  },
  {
    id: "3",
    slug: "villa-on-grand-avenue",
    title: "Villa on Grand Avenue",
    address: "3015 Grand Avenue, Miami, FL",
    city: "Miami",
    price: 4750,
    priceLabel: "$4,750.00 Monthly",
    status: "For Rent",
    type: "Villa",
    bedrooms: 4,
    bathrooms: 4,
    area: 9350,
    areaUnit: "Sq Ft",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe644c60d?w=1200&h=800&fit=crop",
    ],
    badges: ["Featured", "Trendy"],
    agentId: "1",
    addedDate: "June 16, 2020",
    description:
      "Spacious and fabulous home in a prime location. This executive style four bed, four bath home has impact-resistant windows, renovated kitchen, and a resort-style backyard.",
    features: ["Resort Pool", "Home Office", "Smart Home", "Guest House", "Outdoor Kitchen"],
  },
  {
    id: "4",
    slug: "home-in-coral-gables",
    title: "Home in Coral Gables",
    address: "Coral Gables, FL",
    city: "Coral Gables",
    price: 850000,
    status: "For Sale",
    type: "Single Family",
    bedrooms: 4,
    bathrooms: 4.5,
    area: 3800,
    areaUnit: "Sq Ft",
    image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&h=800&fit=crop",
    ],
    badges: ["Featured"],
    agentId: "2",
    addedDate: "June 15, 2020",
    description:
      "Elegant retreat in a quiet Coral Gables setting. This home provides wonderful entertaining spaces with a chef's kitchen opening to a covered terrace and lush tropical garden.",
    features: ["Chef Kitchen", "Covered Terrace", "Tropical Garden", "Two-Car Garage"],
  },
  {
    id: "5",
    slug: "villa-on-hollywood-boulevard",
    title: "Villa on Hollywood Boulevard",
    address: "Hatteras Lane, Hollywood, FL 33019, USA",
    city: "Hollywood",
    price: 740000,
    status: "For Sale",
    type: "Villa",
    bedrooms: 3,
    bathrooms: 4,
    area: 4530,
    areaUnit: "Sq Ft",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop",
    ],
    agentId: "3",
    addedDate: "June 13, 2020",
    description:
      "The very best waterfront location in Harbor Islands complete with panoramic views, private dock, and meticulously maintained interiors throughout.",
    features: ["Private Dock", "Panoramic Views", "Updated Bathrooms", "Open Floor Plan"],
  },
  {
    id: "6",
    slug: "spacious-apartment",
    title: "Spacious Apartment",
    address: "Downtown Miami, FL",
    city: "Miami",
    price: 2650,
    priceLabel: "$2,650.00 Monthly",
    status: "For Rent",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1850,
    areaUnit: "sq ft",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop",
    ],
    agentId: "4",
    addedDate: "June 10, 2020",
    description:
      "Luxury apartment available in an ideal location, with city and bay views, floor-to-ceiling windows, and premium building amenities.",
    features: ["City Views", "Gym Access", "Concierge", "Rooftop Pool"],
  },
  {
    id: "7",
    slug: "luxury-apartment",
    title: "Luxury Apartment",
    address: "Brickell, Miami, FL",
    city: "Miami",
    price: 2500,
    priceLabel: "$2,500.00 Monthly",
    status: "For Rent",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1650,
    areaUnit: "sq ft",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop",
    ],
    badges: ["Featured"],
    agentId: "4",
    addedDate: "June 8, 2020",
    description:
      "Luxury apartment available in an ideal location, with city and water views, modern finishes, and walkable access to dining and nightlife.",
    features: ["Modern Finishes", "In-Unit Laundry", "Balcony", "Parking"],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "gallery-post-format",
    title: "Gallery Post Format",
    excerpt:
      "Competently harness enterprise portals via revolutionary e-tailers. Monotonectally recaptiualize one-to-one relationships whereas scalable solutions.",
    content:
      "Competently harness enterprise portals via revolutionary e-tailers. Monotonectally recaptiualize one-to-one relationships whereas scalable solutions. Enthusiastically disintermediate progressive innovation before high-payoff metrics.",
    author: "John Doe",
    date: "May 28, 2020",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop",
    format: "gallery",
  },
  {
    id: "2",
    slug: "image-post-format",
    title: "Image Post Format",
    excerpt:
      "Enthusiastically disintermediate progressive innovation before high-payoff metrics. Intrinsicly generate sticky services without functionalized experiences.",
    content:
      "Enthusiastically disintermediate progressive innovation before high-payoff metrics. Intrinsicly generate sticky services without functionalized experiences. Uniquely customize future-proof niche markets via worldwide users.",
    author: "John Doe",
    date: "May 25, 2020",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
    format: "image",
  },
  {
    id: "3",
    slug: "video-post-format",
    title: "Video Post Format",
    excerpt:
      "Uniquely customize future-proof niche markets via worldwide users. Proactively negotiate user-centric schemas for optimal collaboration.",
    content:
      "Uniquely customize future-proof niche markets via worldwide users. Proactively negotiate user-centric schemas for optimal collaboration and seamless integration across platforms.",
    author: "John Doe",
    date: "May 22, 2020",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=500&fit=crop",
    format: "video",
  },
];

export const partners: Partner[] = [
  { name: "Partner One", logo: "PARTNER 1" },
  { name: "Partner Two", logo: "PARTNER 2" },
  { name: "Partner Three", logo: "PARTNER 3" },
  { name: "Partner Four", logo: "PARTNER 4" },
  { name: "Partner Five", logo: "PARTNER 5" },
  { name: "Partner Six", logo: "PARTNER 6" },
];

export function getAgentById(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug === slug);
}
