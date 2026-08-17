import { Category, Product, Testimonial, StoreHighlight } from '../types';

export const STORE_CONFIG = {
  name: 'Chandni Garment',
  tagline: 'Fashion for Every Style, Every Occasion',
  shortDescription: 'Discover stylish and comfortable clothing for the whole family at Chandni Garment, Rajajipuram, Lucknow.',
  phone: '+91 87870 82446',
  rawPhone: '918787082446',
  address: 'E-Block Main Market, Rajajipuram, Lucknow, Uttar Pradesh 226017',
  shortAddress: 'Rajajipuram, Lucknow, Uttar Pradesh',
  timing: 'Monday – Sunday: 10:30 AM – 9:30 PM',
  established: 'Trusted by families across Lucknow',
  googleMapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Rajajipuram+Lucknow+Uttar+Pradesh',
  whatsappDefaultMsg: 'Hello Chandni Garment, I would like to know more about your clothing collection.',
};

export const CATEGORIES: Category[] = [
  {
    id: 'women',
    name: "Women’s Wear",
    hindiName: "महिला परिधान",
    iconName: 'Sparkles',
    description: 'Designer sarees, suits, Kurtis, western tops, palazzos & matching sets.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending Collection',
    popularItems: ['Anarkali Suits', 'Georgette Sarees', 'Embroidered Kurtis', 'Western Tops', 'Plazo Sets']
  },
  {
    id: 'men',
    name: "Men’s Wear",
    hindiName: "पुरुष परिधान",
    iconName: 'Shirt',
    description: 'Smart formal shirts, festive kurta-pajama, trousers, casual t-shirts & jeans.',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80',
    badge: 'New Season Fits',
    popularItems: ['Festive Kurtas', 'Formal Shirts', 'Denim Jeans', 'Nehru Jackets', 'Chinos']
  },
  {
    id: 'kids',
    name: "Kids’ Wear",
    hindiName: "बच्चों के कपड़े",
    iconName: 'Smile',
    description: 'Festive ethnic sets, comfortable cotton wear, birthday frocks & trendy combos.',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80',
    badge: 'All Age Groups',
    popularItems: ['Princess Frocks', 'Boys Sherwani Sets', 'Casual Tees & Shorts', 'Festive Ghagras']
  },
  {
    id: 'traditional',
    name: "Traditional Wear",
    hindiName: "पारंपरिक व लखनवी पोशाक",
    iconName: 'Crown',
    description: 'Authentic Lucknowi Chikankari, Banarasi weaves, bridal lehengas & festive heritage.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    badge: 'Lucknow Heritage',
    popularItems: ['Pure Chikankari Kurtas', 'Banarasi Silk Sarees', 'Heavy Bridal Lehengas', 'Sherwanis']
  },
  {
    id: 'casual',
    name: "Casual Wear",
    hindiName: "दैनिक व कैजुअल वियर",
    iconName: 'Flame',
    description: 'Everyday comfort Kurtis, soft tees, stylish denim, coords & breezy summer wear.',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    badge: 'Daily Comfort',
    popularItems: ['Daily Cotton Kurtis', 'Classic Jeans', 'Linen Shirts', 'Loungewear & Co-ords']
  },
  {
    id: 'party',
    name: "Party & Occasion Wear",
    hindiName: "पार्टी व शादी परिधान",
    iconName: 'Gem',
    description: 'Statement gowns, glam lehengas, Indo-western styles & sharp evening suits.',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    badge: 'Wedding & Gala',
    popularItems: ['Indo-Western Gowns', 'Cocktail Sarees', 'Designer Blazers', 'Embellished Lehengas']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'cg-101',
    name: 'Lucknowi Handcrafted Chikankari Anarkali Set',
    category: 'traditional',
    categoryLabel: 'Traditional Wear',
    description: 'Fine hand-embroidered floral Chikankari work with matching dupatta and straight pants. Breathable, royal elegance for festivities.',
    highlights: ['Pure Lucknowi Hand Embroidery', 'Breathable Georgette & Modal Cotton', 'Intricate Mukaish Accent Detail'],
    fabric: 'Premium Georgette / Modal with Cotton Inner',
    sizes: ['S (36)', 'M (38)', 'L (40)', 'XL (42)', 'XXL (44)'],
    colors: [
      { name: 'Pistachio Green', hex: '#A2C2A1' },
      { name: 'Peach Blush', hex: '#F4C2C2' },
      { name: 'Royal White', hex: '#FFFFFF' },
      { name: 'Sky Blue', hex: '#87CEEB' }
    ],
    pricePlaceholder: 'Best Price Guaranteed • Inquire on WhatsApp',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    badge: 'Lucknow Special',
    isPopular: true,
    isFestive: true
  },
  {
    id: 'cg-102',
    name: 'Men Royal Festive Embroidered Kurta Pajama',
    category: 'men',
    categoryLabel: 'Men’s Wear',
    description: 'Classic silk-blend festive kurta featuring subtle mandarin collar threadwork. Ideal for weddings, puja ceremonies, and family functions.',
    highlights: ['Comfort Fit Cut', 'Rich Silk Blend Finish', 'Tear-Resistant Stitching'],
    fabric: 'Jacquard Silk Blend with Cotton Lining',
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: 'Maroon Ruby', hex: '#800000' },
      { name: 'Champagne Gold', hex: '#D4AF37' },
      { name: 'Midnight Navy', hex: '#1B263B' },
      { name: 'Emerald Forest', hex: '#1E4D2B' }
    ],
    pricePlaceholder: 'Affordable & Best Rate • Direct Store Inquiry',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80',
    badge: 'Festive Must-Have',
    isPopular: true,
    isFestive: true
  },
  {
    id: 'cg-103',
    name: 'Embellished Designer Bridal & Party Lehenga',
    category: 'party',
    categoryLabel: 'Party & Occasion Wear',
    description: 'Voluminous flared lehenga with zari, sequin accents, and a scalloped designer border. Complete with a padded blouse and soft net dupatta.',
    highlights: ['Grand 4-Meter Flare (Ghera)', 'Can-Can Padded Layering', 'Customizable Stitching Ready'],
    fabric: 'Rich Velvet / Art Silk & Embroidered Net',
    sizes: ['Semi-Stitched / Free Size (Fits 32 to 44)'],
    colors: [
      { name: 'Deep Maroon', hex: '#5B0E2D' },
      { name: 'Wine Red', hex: '#722F37' },
      { name: 'Rose Gold', hex: '#B76E79' },
      { name: 'Royal Rani Pink', hex: '#C71585' }
    ],
    pricePlaceholder: 'Exclusive Collection • WhatsApp for In-Store Video Preview',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    badge: 'Grand Wedding Pick',
    isPopular: true,
    isFestive: true
  },
  {
    id: 'cg-104',
    name: 'Kids Royal Sherwani & Kurta Set with Dhoti',
    category: 'kids',
    categoryLabel: 'Kids’ Wear',
    description: 'Ultra-soft kid-friendly festive sherwani set designed with non-itchy lining. Keeps your child looking handsome and happy all day long.',
    highlights: ['100% Skin-Friendly Soft Lining', 'Easy Elastic Waistband', 'Wrinkle Resistant Fabric'],
    fabric: 'Soft Brocade Silk & Organic Cotton',
    sizes: ['1-2 Yrs', '3-4 Yrs', '5-6 Yrs', '7-8 Yrs', '9-10 Yrs', '11-12 Yrs'],
    colors: [
      { name: 'Royal Gold & Maroon', hex: '#C59B27' },
      { name: 'Ivory Cream & Blue', hex: '#FDFBF7' },
      { name: 'Teal Green', hex: '#008080' }
    ],
    pricePlaceholder: 'Family-Friendly Pricing • Ask on WhatsApp',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80',
    badge: 'Kids Favorite',
    isNewArrival: true
  },
  {
    id: 'cg-105',
    name: 'Banarasi Zari Woven Heritage Saree',
    category: 'traditional',
    categoryLabel: 'Traditional Wear',
    description: 'Timeless floral booti zari woven pallu saree with rich border. Paired with unstitched contrast designer blouse fabric.',
    highlights: ['Pure Zari Craftsmanship', 'Lightweight Easy-Drape Silk', 'Rich Festive Border'],
    fabric: 'Banarasi Katan Silk Blend',
    sizes: ['Standard 6.3 Mtrs with Blouse Piece'],
    colors: [
      { name: 'Crimson Red', hex: '#990000' },
      { name: 'Peacock Teal', hex: '#005F73' },
      { name: 'Mustard Gold', hex: '#E0A96D' },
      { name: 'Bottle Green', hex: '#0B6623' }
    ],
    pricePlaceholder: 'Value for Money • Message for Colors & Video',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    badge: 'Heritage Classic',
    isPopular: true
  },
  {
    id: 'cg-106',
    name: 'Men Slim-Fit Premium Formal Cotton Shirt',
    category: 'men',
    categoryLabel: 'Men’s Wear',
    description: 'Crisp, wrinkle-resistant 100% combed cotton formal shirt. Tailored for office, meetings, celebrations, and daily executive charm.',
    highlights: ['100% Breathable Combed Cotton', 'Spread Collar with Stiffener', 'All-Day Comfort Fit'],
    fabric: 'Giza Cotton Superfine Weave',
    sizes: ['39 (M)', '40 (L)', '42 (XL)', '44 (XXL)'],
    colors: [
      { name: 'Crisp White', hex: '#FFFFFF' },
      { name: 'Sky Azure', hex: '#CAE9FF' },
      { name: 'Dusty Pink', hex: '#D8A47F' },
      { name: 'Charcoal Black', hex: '#2B2D42' }
    ],
    pricePlaceholder: 'Everyday Best Rates • Inquire Sizes',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
    badge: 'Everyday Classic',
    isNewArrival: true
  },
  {
    id: 'cg-107',
    name: 'Contemporary Daily Cotton Printed Kurti Set',
    category: 'casual',
    categoryLabel: 'Casual Wear',
    description: 'All-day comfort A-line straight kurti with breathable cotton pants and cotton dupatta. Perfect for Lucknow summers, office, and college.',
    highlights: ['Pure 60x60 Cotton', 'Color Fast Guarantee', 'Side Slits with Pocket Detail'],
    fabric: '100% Pure Jaipuri Cotton',
    sizes: ['M (38)', 'L (40)', 'XL (42)', 'XXL (44)', '3XL (46)'],
    colors: [
      { name: 'Indigo Blue', hex: '#264653' },
      { name: 'Terracotta Rust', hex: '#E76F51' },
      { name: 'Sage Mint', hex: '#2A9D8F' }
    ],
    pricePlaceholder: 'Pocket-Friendly Rate • Quick WhatsApp Booking',
    image: 'https://images.unsplash.com/photo-1589810635657-232948472d98?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    isPopular: true
  },
  {
    id: 'cg-108',
    name: 'Little Princess Tiered Festive Net Frock',
    category: 'kids',
    categoryLabel: 'Kids’ Wear',
    description: 'Dreamy layered butterfly tulle frock with soft inner cotton satin. Adorned with bow waist belt and flower brooch.',
    highlights: ['Multi-layered Bounce', 'Zero-Itch Guaranteed Fabric', 'Back Bow Sash Tie'],
    fabric: 'Soft Feather Tulle & Cotton Satin',
    sizes: ['2-3 Yrs', '4-5 Yrs', '6-7 Yrs', '8-9 Yrs', '10-11 Yrs'],
    colors: [
      { name: 'Candy Pink', hex: '#FF69B4' },
      { name: 'Lavender Violet', hex: '#BDB2FF' },
      { name: 'Mint Aqua', hex: '#A0C4FF' }
    ],
    pricePlaceholder: 'Affordable Festive Pricing • Inquire on WhatsApp',
    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80',
    badge: 'Kids Favorite',
    isFestive: true
  },
  {
    id: 'cg-109',
    name: 'Men Tailored Textured Bandhgala Nehru Jacket',
    category: 'men',
    categoryLabel: 'Men’s Wear',
    description: 'Structured self-texture sleeveless jacket with metallic brass buttons and pocket square slit. Layers effortlessly over kurtas and shirts.',
    highlights: ['Slim Tailored Silhouette', 'Premium Brass Buttons', 'Dual Inner Pockets'],
    fabric: 'Matka Silk & Jute Blend',
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: 'Antique Gold', hex: '#CBA135' },
      { name: 'Maroon Wine', hex: '#651C32' },
      { name: 'Jet Black', hex: '#111111' }
    ],
    pricePlaceholder: 'Store Special • Check Available Sizes',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    badge: 'Festive Classic',
    isFestive: true
  },
  {
    id: 'cg-110',
    name: 'Women Stylish Indo-Western Party Flared Gown',
    category: 'party',
    categoryLabel: 'Party & Occasion Wear',
    description: 'Floor-touch dramatic flared gown with delicate cape sleeves and shimmer handwork yoke. Ideal for reception, sangeet, and festive evenings.',
    highlights: ['Pre-Stitched One-Piece Comfort', 'Modern Draped Silhouette', 'Lightweight Shimmer Fabric'],
    fabric: 'Italian Crepe & Sequined Net',
    sizes: ['M (38)', 'L (40)', 'XL (42)', 'XXL (44)'],
    colors: [
      { name: 'Emerald Green', hex: '#0D5C3A' },
      { name: 'Plum Purple', hex: '#4A154B' },
      { name: 'Sapphire Navy', hex: '#102A43' }
    ],
    pricePlaceholder: 'Affordable Luxury • WhatsApp to Reserve',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending Style',
    isNewArrival: true
  },
  {
    id: 'cg-111',
    name: 'Men Stretchable Slim-Fit Casual Denim & Chino',
    category: 'casual',
    categoryLabel: 'Casual Wear',
    description: 'Durable and flexible stretch denim pants and tailored chinos designed for high-motion day-to-day comfort and contemporary style.',
    highlights: ['4-Way Stretch Comfort', 'Fade-Proof Wash', 'Reinforced Pockets'],
    fabric: 'Cotton Elastane Twill Denim',
    sizes: ['30', '32', '34', '36', '38', '40'],
    colors: [
      { name: 'Deep Indigo', hex: '#1F2937' },
      { name: 'Washed Grey', hex: '#4B5563' },
      { name: 'Khaki Beige', hex: '#D1B894' }
    ],
    pricePlaceholder: 'Everyday Great Deals • Message for Stock',
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80',
    badge: 'Essential',
    isPopular: true
  },
  {
    id: 'cg-112',
    name: 'Designer Chikankari Georgette Saree with Border',
    category: 'women',
    categoryLabel: 'Women’s Wear',
    description: 'Authentic Lucknow hand-woven shadow work chikankari saree with matching running blouse piece. Drapes like a dream.',
    highlights: ['Famous Lucknow Shadow Work', 'Semi-Sheer Flowing Drape', 'Festive Mukaish Pearl Touches'],
    fabric: 'Pure Viscose Georgette',
    sizes: ['Standard 5.5m Saree + 0.8m Blouse'],
    colors: [
      { name: 'Lemon Butter', hex: '#FFF3B0' },
      { name: 'Lavender Mist', hex: '#E6E6FA' },
      { name: 'Powder Blue', hex: '#B0E0E6' },
      { name: 'Blush Pink', hex: '#FFD1DC' }
    ],
    pricePlaceholder: 'Special Lucknow Price • Inquire on WhatsApp',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    badge: 'Lucknow Pride',
    isPopular: true,
    isFestive: true
  }
];

export const WHY_CHOOSE_US: StoreHighlight[] = [
  {
    id: 'variety',
    title: 'Wide Variety of Clothes',
    description: 'Extensive range from daily casuals to grand bridal lehengas, sherwanis, sarees, suits, and kids wear all under one roof.',
    iconName: 'LayoutGrid'
  },
  {
    id: 'latest-styles',
    title: 'Latest Fashion Styles',
    description: 'Regularly updated fresh weekly stock matching current wedding trends, festive moods, and contemporary fashion.',
    iconName: 'Sparkles'
  },
  {
    id: 'quality',
    title: 'Quality Products',
    description: 'Carefully selected fabrics, premium stitching, skin-friendly dyes, and genuine authentic Lucknowi craftsmanship.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'affordable',
    title: 'Affordable Prices',
    description: 'Honest, transparent, and direct-to-customer pricing ensuring outstanding fashion value for every family budget.',
    iconName: 'Tag'
  },
  {
    id: 'family',
    title: 'Clothing for Whole Family',
    description: 'A complete one-stop store for women, men, teenagers, and kids with full size ranges from toddler to plus sizes.',
    iconName: 'Users'
  },
  {
    id: 'friendly-service',
    title: 'Friendly Customer Service',
    description: 'Warm and personalized shopping assistance, trial room facilities, fitting guidance, and instant WhatsApp support.',
    iconName: 'HeartHandshake'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Pooja Srivastava',
    area: 'Rajajipuram, Lucknow',
    rating: 5,
    comment: 'Chandni Garment is our family’s go-to store for every festival and family function. The Chikankari collection is genuine, and the staff is very polite and helpful!',
    date: 'February 2026',
    verified: true
  },
  {
    id: 't2',
    name: 'Amit Verma',
    area: 'Alambagh, Lucknow',
    rating: 5,
    comment: 'Got my brother’s wedding kurta and Nehru jacket from here. Great quality fabric, perfect fitting, and very reasonable pricing compared to big brand malls.',
    date: 'January 2026',
    verified: true
  },
  {
    id: 't3',
    name: 'Neha Tiwari',
    area: 'Chowk / Rajajipuram',
    rating: 5,
    comment: 'Bought beautiful frocks and traditional sets for my kids. The material is so soft and did not cause any irritation. Highly recommend to everyone in Lucknow!',
    date: 'February 2026',
    verified: true
  }
];

export const STORE_FAQS = [
  {
    question: 'Where is Chandni Garment located?',
    answer: 'Chandni Garment is conveniently located in Rajajipuram, Lucknow, Uttar Pradesh. You can easily reach us via the main road or click the "Get Directions" button on this website for GPS navigation.'
  },
  {
    question: 'What types of clothes do you sell?',
    answer: 'We are a complete All Types Clothes Store offering Women’s Wear (Kurtis, Sarees, Lehengas, Suits), Men’s Wear (Kurtas, Shirts, Trousers, Jeans), Kids’ Wear (Ethnic & Casual), Traditional & Lucknowi Chikankari Wear, Casual Daily Wear, and Party / Occasion Wear.'
  },
  {
    question: 'How can I inquire about product prices and size availability?',
    answer: 'Simply click the "Enquire on WhatsApp" button next to any product or the floating WhatsApp icon (+91 87870 82446). We will promptly send you available sizes, colors, pricing, and even live video/photos!'
  },
  {
    question: 'Do you offer custom alterations or sizing support?',
    answer: 'Yes! When you visit our Rajajipuram store, our friendly team helps with custom trial fittings and alteration adjustments so your clothes fit you like a dream.'
  },
  {
    question: 'What are the store operating hours?',
    answer: 'We are open 7 days a week from 10:30 AM to 9:30 PM, ready to welcome you and your family.'
  }
];
