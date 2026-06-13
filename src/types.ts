export type PosterCategory = 'Form' | 'Typography' | 'Image';

export interface Poster {
  id: string;
  title: string;
  category: PosterCategory;
  description: string;
  imageUrl: string; // Dynamic Optimized WebP/JPEG Base64 string
  ownerId: string;
  ownerEmail: string;
  createdAt: any; // Firestore Timestamp
  updatedAt: any; // Firestore Timestamp
}

export interface UserSession {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}
