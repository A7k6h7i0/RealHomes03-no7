export type PropertyStatus = "For Sale" | "For Rent";
export type PropertyBadge = "Featured" | "Hot" | "Trendy";

export interface Agent {
  id: string;
  slug: string;
  name: string;
  agency: string;
  email: string;
  phone: string;
  office: string;
  image: string;
  listedCount: number;
  bio: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  address: string;
  city: string;
  price: number;
  priceLabel?: string;
  status: PropertyStatus;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  image: string;
  gallery: string[];
  badges?: PropertyBadge[];
  agentId: string;
  addedDate: string;
  rating?: number;
  description: string;
  features: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  format: "gallery" | "image" | "video";
}

export interface Partner {
  name: string;
  logo: string;
}
