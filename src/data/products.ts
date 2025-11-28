export interface Category {
  id: string;
  slug: string;
  name_fr: string;
  name_ar: string;
  icon: string;
  display_order: number;
}

export interface Product {
  id: string;
  category_id: string;
  slug: string;
  name_fr: string;
  name_ar: string;
  description_fr: string;
  description_ar: string;
  price_dzd: number;
  original_price_dzd?: number;
  image_url: string;
  images: string[];
  specs: Record<string, string>;
  is_featured: boolean;
  in_stock: boolean;
}

export const categories: Category[] = [
  {
    id: '1',
    slug: 'smartphones',
    name_fr: 'Smartphones',
    name_ar: 'الهواتف الذكية',
    icon: 'Smartphone',
    display_order: 1,
  },
  {
    id: '2',
    slug: 'laptops',
    name_fr: 'Ordinateurs Portables',
    name_ar: 'أجهزة الكمبيوتر المحمولة',
    icon: 'Laptop',
    display_order: 2,
  },
  {
    id: '3',
    slug: 'tablets',
    name_fr: 'Tablettes',
    name_ar: 'الأجهزة اللوحية',
    icon: 'Tablet',
    display_order: 3,
  },
  {
    id: '4',
    slug: 'smartwatches',
    name_fr: 'Montres Connectées',
    name_ar: 'الساعات الذكية',
    icon: 'Watch',
    display_order: 4,
  },
  {
    id: '5',
    slug: 'audio',
    name_fr: 'Audio',
    name_ar: 'الصوتيات',
    icon: 'Headphones',
    display_order: 5,
  },
];

export const products: Product[] = [
  {
    id: '1',
    category_id: '1',
    slug: 'iphone-15-pro-max',
    name_fr: 'iPhone 15 Pro Max',
    name_ar: 'آيفون 15 برو ماكس',
    description_fr: 'Le summum de l\'innovation Apple avec puce A17 Pro, appareil photo 48MP et design en titane.',
    description_ar: 'قمة الابتكار من أبل مع شريحة A17 Pro وكاميرا 48 ميجابكسل وتصميم من التيتانيوم.',
    price_dzd: 389000,
    original_price_dzd: 429000,
    image_url: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Écran': '6.7" Super Retina XDR',
      'Processeur': 'A17 Pro',
      'Mémoire': '256GB',
      'Caméra': '48MP + 12MP + 12MP',
      'Batterie': '4422 mAh',
    },
    is_featured: true,
    in_stock: true,
  },
  {
    id: '2',
    category_id: '1',
    slug: 'samsung-galaxy-s24-ultra',
    name_fr: 'Samsung Galaxy S24 Ultra',
    name_ar: 'سامسونج جالاكسي S24 ألترا',
    description_fr: 'Puissance maximale avec Snapdragon 8 Gen 3, écran Dynamic AMOLED 2X et S Pen intégré.',
    description_ar: 'قوة قصوى مع Snapdragon 8 Gen 3 وشاشة Dynamic AMOLED 2X وقلم S Pen مدمج.',
    price_dzd: 329000,
    image_url: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Écran': '6.8" Dynamic AMOLED 2X',
      'Processeur': 'Snapdragon 8 Gen 3',
      'Mémoire': '512GB',
      'Caméra': '200MP + 50MP + 12MP',
      'Batterie': '5000 mAh',
    },
    is_featured: true,
    in_stock: true,
  },
  {
    id: '3',
    category_id: '2',
    slug: 'macbook-pro-16-m3',
    name_fr: 'MacBook Pro 16" M3 Pro',
    name_ar: 'ماك بوك برو 16 إنش M3 برو',
    description_fr: 'Performance professionnelle avec puce M3 Pro, écran Liquid Retina XDR et autonomie exceptionnelle.',
    description_ar: 'أداء احترافي مع شريحة M3 Pro وشاشة Liquid Retina XDR وبطارية استثنائية.',
    price_dzd: 589000,
    image_url: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Écran': '16" Liquid Retina XDR',
      'Processeur': 'Apple M3 Pro',
      'RAM': '18GB',
      'Stockage': '512GB SSD',
      'Autonomie': '22 heures',
    },
    is_featured: true,
    in_stock: true,
  },
  {
    id: '4',
    category_id: '2',
    slug: 'dell-xps-15',
    name_fr: 'Dell XPS 15',
    name_ar: 'ديل XPS 15',
    description_fr: 'Portable haut de gamme avec écran InfinityEdge 4K et performances Intel Core i9.',
    description_ar: 'كمبيوتر محمول متميز مع شاشة InfinityEdge 4K وأداء Intel Core i9.',
    price_dzd: 429000,
    original_price_dzd: 469000,
    image_url: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Écran': '15.6" 4K OLED',
      'Processeur': 'Intel Core i9-13900H',
      'RAM': '32GB',
      'Stockage': '1TB SSD',
      'GPU': 'NVIDIA RTX 4060',
    },
    is_featured: false,
    in_stock: true,
  },
  {
    id: '5',
    category_id: '3',
    slug: 'ipad-pro-12-9-m2',
    name_fr: 'iPad Pro 12.9" M2',
    name_ar: 'آيباد برو 12.9 إنش M2',
    description_fr: 'Tablette professionnelle ultime avec puce M2, écran Liquid Retina XDR et support Apple Pencil.',
    description_ar: 'جهاز لوحي احترافي مع شريحة M2 وشاشة Liquid Retina XDR ودعم Apple Pencil.',
    price_dzd: 279000,
    image_url: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Écran': '12.9" Liquid Retina XDR',
      'Processeur': 'Apple M2',
      'Stockage': '256GB',
      'Caméra': '12MP + 10MP',
      '5G': 'Oui',
    },
    is_featured: false,
    in_stock: true,
  },
  {
    id: '6',
    category_id: '4',
    slug: 'apple-watch-series-9',
    name_fr: 'Apple Watch Series 9',
    name_ar: 'أبل واتش سلسلة 9',
    description_fr: 'Montre connectée avec puce S9, écran Always-On Retina et suivi santé avancé.',
    description_ar: 'ساعة ذكية مع شريحة S9 وشاشة Retina دائمة التشغيل ومراقبة صحية متقدمة.',
    price_dzd: 119000,
    original_price_dzd: 139000,
    image_url: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Écran': '1.9" Always-On Retina',
      'Processeur': 'S9 SiP',
      'Résistance': 'Eau 50m',
      'Capteurs': 'ECG, SpO2, Température',
      'Autonomie': '18 heures',
    },
    is_featured: true,
    in_stock: true,
  },
  {
    id: '7',
    category_id: '5',
    slug: 'airpods-pro-2',
    name_fr: 'AirPods Pro (2ème génération)',
    name_ar: 'إيربودز برو (الجيل الثاني)',
    description_fr: 'Écouteurs sans fil avec réduction de bruit active adaptative et audio spatial personnalisé.',
    description_ar: 'سماعات لاسلكية مع إلغاء نشط للضوضاء وصوت مكاني مخصص.',
    price_dzd: 59000,
    image_url: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Type': 'Intra-auriculaires',
      'ANC': 'Adaptative',
      'Audio Spatial': 'Oui',
      'Autonomie': '6h (30h avec boîtier)',
      'Résistance': 'IPX4',
    },
    is_featured: false,
    in_stock: true,
  },
  {
    id: '8',
    category_id: '5',
    slug: 'sony-wh-1000xm5',
    name_fr: 'Sony WH-1000XM5',
    name_ar: 'سوني WH-1000XM5',
    description_fr: 'Casque premium avec meilleure réduction de bruit du marché et qualité audio exceptionnelle.',
    description_ar: 'سماعة رأس متميزة مع أفضل إلغاء للضوضاء وجودة صوت استثنائية.',
    price_dzd: 89000,
    original_price_dzd: 99000,
    image_url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800'],
    specs: {
      'Type': 'Circum-auriculaire',
      'ANC': 'Industrie leader',
      'Pilotes': '30mm',
      'Autonomie': '30 heures',
      'Hi-Res Audio': 'LDAC',
    },
    is_featured: false,
    in_stock: true,
  },
];
