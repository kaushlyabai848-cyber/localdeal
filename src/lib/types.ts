export type UserRole = 'user' | 'shop owner';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type Offer = {
  id:string;
  title: string;
  description: string;
  discount: number;
  imageUrl: string;
  imageHint: string;
  location: {
    lat: number;
    lng: number;
  };
  createdAt: string;
  boosted: boolean;
  shopOwnerId: string;
  distance?: number;
};
