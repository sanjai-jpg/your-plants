
import { Product, TeamMember } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // Plants
  {
    id: 'p1',
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    price: 45,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&q=80',
    description: 'Famous for its natural leaf-holes, it is a statement plant for any room.',
    category: 'Plants',
    tags: ['indoor', 'tropical', 'large-leaf']
  },
  {
    id: 'p2',
    name: 'Snake Plant',
    scientificName: 'Dracaena trifasciata',
    price: 25,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1b30?w=800&q=80',
    description: 'One of the toughest plants you can find. Perfect for beginners.',
    category: 'Plants',
    tags: ['indoor', 'low-light', 'beginner-friendly']
  },
  // Seeds
  {
    id: 's1',
    name: 'Lavender Seeds',
    price: 5,
    image: 'https://images.unsplash.com/photo-1595181852980-0447ba9ca4d2?w=800&q=80',
    description: 'High-quality English Lavender seeds for aromatic garden borders.',
    category: 'Seeds',
    tags: ['outdoor', 'fragrant', 'pollinator-friendly']
  },
  {
    id: 's2',
    name: 'Cherry Tomato Seeds',
    price: 4,
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800&q=80',
    description: 'Sweet, prolific cherry tomato seeds for your kitchen garden.',
    category: 'Seeds',
    tags: ['edible', 'sun-loving', 'vegetable']
  },
  // Fertilizers
  {
    id: 'f1',
    name: 'Organic Liquid Seaweed',
    price: 18,
    image: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=800&q=80',
    description: 'Boost plant growth and root health with 100% organic seaweed extract.',
    category: 'Fertilizer',
    tags: ['organic', 'growth-booster', 'liquid']
  },
  {
    id: 'f2',
    name: 'Slow-Release Pellets',
    price: 12,
    image: 'https://images.unsplash.com/photo-1585336139118-b277ff879f97?w=800&q=80',
    description: 'Provide steady nutrition for up to 6 months for all potted plants.',
    category: 'Fertilizer',
    tags: ['maintenance', 'potted-plants', 'easy-use']
  },
  // Accessories
  {
    id: 'a1',
    name: 'Terracotta Pot Set',
    price: 35,
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    description: 'Breathable clay pots perfect for succulents and moisture-sensitive plants.',
    category: 'Accessories',
    tags: ['pottery', 'breathable', 'classic']
  },
  {
    id: 'a2',
    name: 'Ergonomic Pruning Shears',
    price: 22,
    image: 'https://images.unsplash.com/photo-1598901861713-54ad16a7e70e?w=800&q=80',
    description: 'Stainless steel blades with comfort grip for precise plant maintenance.',
    category: 'Accessories',
    tags: ['tools', 'maintenance', 'essential']
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Dr. Flora Green',
    role: 'Lead Botanist',
    bio: 'Ph.D. in Plant Biology with 15 years of experience in tropical flora.',
    image: 'https://picsum.photos/seed/flora/200/200'
  },
  {
    name: 'Alex Root',
    role: 'Operations Head',
    bio: 'Dedicated to sustainable logistics and eco-friendly packaging.',
    image: 'https://picsum.photos/seed/alex/200/200'
  },
  {
    name: 'Sarah Bloom',
    role: 'Community Manager',
    bio: 'Passionate about connecting plant lovers and hosting workshops.',
    image: 'https://picsum.photos/seed/sarah/200/200'
  },
  {
    name: 'Marcus Soil',
    role: 'Sustainability Lead',
    bio: 'Expert in organic fertilizers and regenerative gardening.',
    image: 'https://picsum.photos/seed/marcus/200/200'
  }
];
