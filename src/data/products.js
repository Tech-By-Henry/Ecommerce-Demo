export const productSeedData = [
  {
    id: 'pizza-margherita-bloom',
    slug: 'margherita-bloom',
    name: 'Margherita Bloom',
    category: 'pizza',
    shortDescription: 'Stone-baked classic with basil oil and blistered mozzarella.',
    description:
      'A bright, crowd-pleasing pizza finished with slow-cooked tomato sauce, fresh basil oil, and creamy mozzarella on a crisp, airy crust.',
    image:
      'https://images.unsplash.com/photo-1772494047915-79042d21eb09?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600',
    featured: true,
    inStock: true,
    basePrice: 6500,
    tags: ['best seller', 'vegetarian'],
    variants: [
      { id: 'small', name: 'small', label: 'Small', price: 6500 },
      { id: 'medium', name: 'medium', label: 'Medium', price: 9200 },
      { id: 'large', name: 'large', label: 'Large', price: 12700 },
    ],
    extras: [
      { id: 'extra-cheese', name: 'Extra Cheese', price: 1200 },
      { id: 'mushrooms', name: 'Mushrooms', price: 900 },
      { id: 'pepperoni', name: 'Pepperoni', price: 1800 },
    ],
  },
  {
    id: 'pizza-pepperoni-flare',
    slug: 'pepperoni-flare',
    name: 'Pepperoni Flare',
    category: 'pizza',
    shortDescription: 'Smoky pepperoni, mozzarella, and chili honey finish.',
    description:
      'Bold pepperoni, rich tomato sauce, bubbling mozzarella, and a subtle chili honey drizzle for a sweet heat finish.',
    image:
      'https://images.unsplash.com/photo-1745031601356-b897d614f21f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600',
    featured: true,
    inStock: true,
    basePrice: 7600,
    tags: ['spicy', 'fan favorite'],
    variants: [
      { id: 'small', name: 'small', label: 'Small', price: 7600 },
      { id: 'medium', name: 'medium', label: 'Medium', price: 10400 },
      { id: 'large', name: 'large', label: 'Large', price: 14100 },
    ],
    extras: [
      { id: 'extra-cheese', name: 'Extra Cheese', price: 1200 },
      { id: 'pepperoni', name: 'Pepperoni', price: 1800 },
      { id: 'jalapenos', name: 'Jalapenos', price: 700 },
    ],
  },
  {
    id: 'pizza-garden-supreme',
    slug: 'garden-supreme',
    name: 'Garden Supreme',
    category: 'pizza',
    shortDescription: 'Roasted peppers, onions, mushrooms, and herb glaze.',
    description:
      'A colorful vegetarian pizza layered with roasted peppers, sweet onions, mushrooms, olives, and a fragrant herb glaze.',
    image:
      'https://images.unsplash.com/photo-1767065603868-3ab099506cea?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600',
    featured: false,
    inStock: true,
    basePrice: 7100,
    tags: ['fresh', 'vegetarian'],
    variants: [
      { id: 'small', name: 'small', label: 'Small', price: 7100 },
      { id: 'medium', name: 'medium', label: 'Medium', price: 9800 },
      { id: 'large', name: 'large', label: 'Large', price: 13400 },
    ],
    extras: [
      { id: 'extra-cheese', name: 'Extra Cheese', price: 1200 },
      { id: 'mushrooms', name: 'Mushrooms', price: 900 },
      { id: 'olives', name: 'Olives', price: 750 },
    ],
  },
  {
    id: 'pastry-butter-croissant-box',
    slug: 'butter-croissant-box',
    name: 'Butter Croissant Box',
    category: 'pastries',
    shortDescription: 'Buttery layered croissants with flaky golden edges.',
    description:
      'Freshly baked croissants with rich cultured butter, delicate layers, and a tender center. Perfect for breakfast spreads or gifting.',
    image:
      'https://images.unsplash.com/photo-1721277000438-488066df7ac8?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvaXNzYW50JTIwYW5kJTIwY29mZmVlfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=1600',
    featured: true,
    inStock: true,
    basePrice: 2200,
    tags: ['breakfast', 'bakery'],
    variants: [
      { id: 'single', name: 'single', label: 'Single', price: 2200 },
      { id: 'box-4', name: 'box-4', label: 'Box of 4', price: 8200 },
      { id: 'box-8', name: 'box-8', label: 'Box of 8', price: 15800 },
    ],
    extras: [
      { id: 'chocolate-drizzle', name: 'Chocolate Drizzle', price: 700 },
      { id: 'whipped-cream', name: 'Whipped Cream', price: 800 },
    ],
  },
  {
    id: 'pastry-chicken-pie-parcel',
    slug: 'chicken-pie-parcel',
    name: 'Chicken Pie Parcel',
    category: 'pastries',
    shortDescription: 'Rich creamy filling wrapped in a flaky pastry shell.',
    description:
      'Savory chicken pie parcels with seasoned shredded chicken, vegetables, and a buttery pastry crust baked to a golden finish.',
    image:
      'https://images.unsplash.com/photo-1650915850372-a92360254e89?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2hpY2tlbiUyMHBpZXxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600',
    featured: false,
    inStock: true,
    basePrice: 2800,
    tags: ['savory', 'lunch'],
    variants: [
      { id: 'single', name: 'single', label: 'Single', price: 2800 },
      { id: 'duo', name: 'duo', label: 'Duo Pack', price: 5200 },
      { id: 'party-6', name: 'party-6', label: 'Party 6', price: 14900 },
    ],
    extras: [
      { id: 'pepper-sauce', name: 'Pepper Sauce', price: 500 },
      { id: 'cheese-dip', name: 'Cheese Dip', price: 900 },
    ],
  },
  {
    id: 'pastry-cinnamon-swirl-rolls',
    slug: 'cinnamon-swirl-rolls',
    name: 'Cinnamon Swirl Rolls',
    category: 'pastries',
    shortDescription: 'Soft rolls with cinnamon sugar and silky glaze.',
    description:
      'Warm, airy cinnamon rolls layered with butter and spice, topped with vanilla glaze for an indulgent bakery finish.',
    image:
      'https://images.unsplash.com/photo-1693407839053-04089e33b60d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600',
    featured: true,
    inStock: true,
    basePrice: 2600,
    tags: ['sweet', 'dessert'],
    variants: [
      { id: 'single', name: 'single', label: 'Single', price: 2600 },
      { id: 'box-4', name: 'box-4', label: 'Box of 4', price: 9800 },
      { id: 'box-8', name: 'box-8', label: 'Box of 8', price: 18800 },
    ],
    extras: [
      { id: 'chocolate-drizzle', name: 'Chocolate Drizzle', price: 700 },
      { id: 'whipped-cream', name: 'Whipped Cream', price: 800 },
    ],
  },
  {
    id: 'drink-iced-caramel-latte',
    slug: 'iced-caramel-latte',
    name: 'Iced Caramel Latte',
    category: 'drinks',
    shortDescription: 'Espresso, milk, caramel, and soft cloud foam.',
    description:
      'A smooth chilled latte sweetened with caramel syrup and topped with creamy foam for an easy premium café feel.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aWNlZCUyMGxhdHRlfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=1600',
    featured: true,
    inStock: true,
    basePrice: 3500,
    tags: ['coffee', 'cold'],
    variants: [
      { id: 'regular', name: 'regular', label: 'Regular', price: 3500 },
      { id: 'large', name: 'large', label: 'Large', price: 4300 },
    ],
    extras: [
      { id: 'whipped-cream', name: 'Whipped Cream', price: 800 },
      { id: 'oat-milk', name: 'Oat Milk', price: 900 },
      { id: 'caramel-shot', name: 'Caramel Shot', price: 600 },
    ],
  },
  {
    id: 'drink-tropical-zobo-sparkler',
    slug: 'tropical-zobo-sparkler',
    name: 'Tropical Zobo Sparkler',
    category: 'drinks',
    shortDescription: 'Hibiscus cooler with pineapple, citrus, and sparkle.',
    description:
      'A vibrant sparkling zobo blend brightened with pineapple and citrus notes for a refreshing house signature drink.',
    image:
      'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bW9ja3RhaWx8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.0.3&q=60&w=1600',
    featured: false,
    inStock: true,
    basePrice: 2100,
    tags: ['house favorite', 'refreshing'],
    variants: [
      { id: 'regular', name: 'regular', label: 'Regular', price: 2100 },
      { id: 'large', name: 'large', label: 'Large', price: 2900 },
    ],
    extras: [
      { id: 'ginger-shot', name: 'Ginger Shot', price: 500 },
      { id: 'mint-leaf', name: 'Mint Leaf', price: 300 },
    ],
  },
  {
    id: 'drink-citrus-mint-cooler',
    slug: 'citrus-mint-cooler',
    name: 'Citrus Mint Cooler',
    category: 'drinks',
    shortDescription: 'Lemon-lime cooler with cucumber and garden mint.',
    description:
      'Bright citrus, crisp cucumber, and cool mint come together in a light refreshing drink made for sunny afternoons.',
    image:
      'https://images.unsplash.com/photo-1745244000870-688dba4aeb8b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600',
    featured: false,
    inStock: false,
    basePrice: 2400,
    tags: ['seasonal', 'light'],
    variants: [
      { id: 'regular', name: 'regular', label: 'Regular', price: 2400 },
      { id: 'large', name: 'large', label: 'Large', price: 3200 },
    ],
    extras: [
      { id: 'mint-leaf', name: 'Mint Leaf', price: 300 },
      { id: 'lime-boost', name: 'Lime Boost', price: 400 },
    ],
  },
]

export const categoryMeta = [
  {
    id: 'pizza',
    label: 'Pizza',
    description: 'Stone-baked pies with premium toppings and flexible sizes.',
  },
  {
    id: 'pastries',
    label: 'Pastries',
    description: 'Fresh-baked sweet and savory treats for any time of day.',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    description: 'Coffee, coolers, and house-made refreshers to complete the order.',
  },
]
