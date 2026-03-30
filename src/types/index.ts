export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
};

export type City = {
  id: string;
  name: string;
  image: string;
  description: string;
};

export type Contributor = {
  id: string;
  name: string;
  avatar: string;
  city: string;
  bio: string;
  specialties: string[];
  totalPlaces: number;
  totalPosts: number;
};

export type Place = {
  id: string;
  slug: string;
  title: string;
  city: string;
  district: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  gallery: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  featured: boolean;
  contributorId: string;
  bestSeason: string;
  entryInfo: string;
  tags: string[];
  popularity: number;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  authorId: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  featured: boolean;
};
