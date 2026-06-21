import { MenuItem, Review, VibeItem } from './types';

// Let's import the local generated images safely. 
// We can use their paths directly as static assets.
import heroImage from './assets/images/twins_cafe_hero_1782079645124.jpg';
import biryaniImage from './assets/images/twins_cafe_biryani_1782079660646.jpg';
import interiorImage from './assets/images/twins_cafe_interior_1782079674507.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter1',
    name: 'Spicy Chicken Lollipop',
    price: 180,
    description: 'Crispy, juicy chicken drumettes tossed in a rich schezwan spice glaze, served with a tangy dip.',
    category: 'Starters',
    image: 'https://www.yummytummyaarthi.com/wp-content/uploads/2021/11/chicken-lollipop-1.jpeg',
    isVeg: false,
    rating: 4.8,
    reviewsCount: 142,
    isFeatured: true
  },
  {
    id: 'starter2',
    name: 'Crispy Chili Babycorn',
    price: 140,
    description: 'Tender baby corn spears golden-fried and tossed with crunchy bell peppers, onions, and spicy green chilies.',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.5,
    reviewsCount: 88,
    isFeatured: false
  },
  {
    id: 'starter3',
    name: 'Twins Special Steamed Momos',
    price: 110,
    description: 'Delicate handmade dumplings stuffed with garden-fresh veggies or seasoned chicken, served with a fire-roasted red chili dip.',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.6,
    reviewsCount: 115,
    isFeatured: false
  },

  // Biryani
  {
    id: 'biryani1',
    name: 'Royal Chicken Biryani',
    price: 220,
    description: 'Aromatic Dum Biryani with premium long-grain Basmati rice, slow-cooked juicy chicken, egg, and a blend of hand-pounded spices.',
    category: 'Biryani',
    // We use our premium generated Biryani image here!
    image: biryaniImage,
    isVeg: false,
    rating: 4.9,
    reviewsCount: 204,
    isFeatured: true
  },
  {
    id: 'biryani2',
    name: 'Aromatic Egg Biryani',
    price: 160,
    description: 'Fragrant saffron rice layered with spiced boiled eggs, caramelized onions, and fresh mint, served with creamy raita.',
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop',
    isVeg: false,
    rating: 4.4,
    reviewsCount: 76,
    isFeatured: false
  },

  // Main Course
  {
    id: 'main1',
    name: 'Char-Grilled Chicken Kababs',
    price: 200,
    description: 'Mouth-watering boneless chicken pieces marinated with tandoori spices and organic yogurt, roasted in a hot clay oven.',
    category: 'Main Course',
    image: 'https://www.recipetineats.com/tachyon/2026/03/Kebab-shop-chicken-skewers_4.jpg?resize=1200%2C1500&zoom=0.54',
    isVeg: false,
    rating: 4.7,
    reviewsCount: 95,
    isFeatured: false
  },
  {
    id: 'main2',
    name: 'Paneer Butter Masala (Veg Special)',
    price: 170,
    description: 'Soft melt-in-the-mouth cottage cheese cubes cooked in a rich, buttery, velvety tomato gravy infused with dry fenugreek.',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.6,
    reviewsCount: 110,
    isFeatured: false
  },
  {
    id: 'main3',
    name: 'Soft Tandoori Butter Naan',
    price: 40,
    description: 'Traditional Indian leavened flatbread baked to perfection in a clay oven and glazed with pure salted butter.',
    category: 'Main Course',
    image: 'https://www.cookclickndevour.com/wp-content/uploads/2015/07/butter-naan-recipe1.jpg',
    isVeg: true,
    rating: 4.5,
    reviewsCount: 64,
    isFeatured: false
  },

  // Drinks
  {
    id: 'drink1',
    name: 'Creamy Cold Coffee (with Chocolate Drizzle)',
    price: 90,
    description: 'Our house specialty! Boldly brewed coffee extract blended creamy, thick, and poured over with rich Swiss chocolate drizzle.',
    category: 'Drinks',
    // We can also use heroImage for hero/best and a public coffee image here,
    // or let's use a nice photo for Cold coffee:
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.8,
    reviewsCount: 165,
    isFeatured: true
  },
  {
    id: 'drink2',
    name: 'Zesty Virgin Mojito',
    price: 100,
    description: 'A cooling, sparkling beverage with fresh muddled mint leaves, lime chunks, organic cane sugar, and chilled club soda.',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.5,
    reviewsCount: 92,
    isFeatured: false
  },
  {
    id: 'drink3',
    name: 'Vibrant Blue Lagoon',
    price: 105,
    description: 'Refreshing and stunning blue sweet citrus blend shaken with ice, fresh lemon juice, and a splash of wild berry.',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.4,
    reviewsCount: 68,
    isFeatured: false
  },

  // Desserts
  {
    id: 'dessert1',
    name: 'Rich Chocolate Fudge Shake',
    price: 120,
    description: 'Thick and decadent milkshake blended with premium chocolate fudge sauce, cocoa, and topped with shaved milk chocolate.',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.7,
    reviewsCount: 89,
    isFeatured: false
  },
  {
    id: 'dessert2',
    name: 'Premium Tri-Flavor Ice Cream Scoop',
    price: 75,
    description: 'An elegant trio scoop of Rich Dark Chocolate, Creamy Madagascar Vanilla, and nutty Butterscotch roasted tiffin.',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop',
    isVeg: true,
    rating: 4.6,
    reviewsCount: 52,
    isFeatured: false
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    name: 'Sayan Banerjee',
    rating: 5,
    text: "The Chicken Lollipop here is absolutely mouth-watering! Perfectly crispy exterior with juicy chicken inside. We also had the Cold Coffee which was super creamy and rich. Twins Cafe is our new favorite budget-friendly hangout spot in Durgapur!",
    date: '3 days ago',
    badge: 'Local Guide • 42 reviews',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev2',
    name: 'Riya Sen',
    rating: 5,
    text: "Amazing ambiance and very cooperative staff. The Chicken Biryani is surprisingly lightweight yet packed with authentic flavor, definitely a must-try. Pocket-friendly prices make it perfect for students. 10/10 recommended!",
    date: '1 week ago',
    badge: 'Reviewer • 8 reviews',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev3',
    name: 'Amit Verma',
    rating: 5,
    text: "The perfect spot to catch up with friends. Warm, cozy lights and wooden tables create a lovely chill vibe. We ordered Momos, Chili Babycorn, and Blue Lagoon mocktails. Service was fast and prices are very pocket-friendly! Twins Cafe delivers great taste!",
    date: '2 weeks ago',
    badge: 'Local Guide • 118 reviews',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  }
];

export const VIBE_IMAGES: VibeItem[] = [
  {
    id: 'vibe1',
    image: interiorImage, // Generated premium cozy cafe image!
    title: 'Cozy Interior Warm Lights',
    widthClass: 'col-span-12 md:col-span-8',
    heightClass: 'h-64 md:h-80'
  },
  {
    id: 'vibe2',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop',
    title: 'Comfortable Modern Wood Styling',
    widthClass: 'col-span-12 md:col-span-4',
    heightClass: 'h-64 md:h-80'
  },
  {
    id: 'vibe3',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop',
    title: 'Great Friends Hangout Spot',
    widthClass: 'col-span-12 md:col-span-5',
    heightClass: 'h-60 md:h-72'
  },
  {
    id: 'vibe4',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=600&auto=format&fit=crop',
    title: 'Freshly Prepared Plates',
    widthClass: 'col-span-12 md:col-span-7',
    heightClass: 'h-60 md:h-72'
  }
];

export const IMAGES = {
  hero: heroImage, // spicy Indian Chicken Lollipop and a creamy Cold Coffee with chocolate drizzle
  biryani: biryaniImage,
  interior: interiorImage
};
