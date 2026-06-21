export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Starters' | 'Biryani' | 'Main Course' | 'Desserts' | 'Drinks';
  image: string;
  isVeg: boolean;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  badge?: string;
  avatar?: string;
}

export interface VibeItem {
  id: string;
  image: string;
  title: string;
  widthClass: string;
  heightClass: string;
}
