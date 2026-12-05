export const MENU_CATEGORIES = [
  { id: 'all', label: 'All', emoji: '🍽️' },
  { id: 'breakfast', label: 'Breakfast', emoji: '🍳' },
  { id: 'meals', label: 'Meals & Bowls', emoji: '🍛' },
  { id: 'snacks', label: 'Snacks', emoji: '🥪' },
  { id: 'beverages', label: 'Beverages', emoji: '☕' },
  { id: 'desserts', label: 'Desserts', emoji: '🍨' },
]

export const MENU_ITEMS = [
  {
    id: 'masala-dosa',
    name: 'Crispy Masala Dosa',
    category: 'breakfast',
    price: 75,
    prepTime: 8,
    isVeg: true,
    isPopular: true,
    rating: 4.8,
    counter: 'Counter 1 · South Express',
    description:
      'Golden fermented crepe stuffed with spiced potato masala, served with coconut chutney & hot sambar.',
    ingredients: ['rice batter', 'urad dal', 'potato masala', 'coconut chutney', 'sambar'],
    tags: ['south indian', 'crispy', 'breakfast', 'filling', 'hot'],
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'poha-cutlet-combo',
    name: 'Kanda Poha & Chai Combo',
    category: 'breakfast',
    price: 55,
    prepTime: 5,
    isVeg: true,
    isPopular: false,
    rating: 4.6,
    counter: 'Counter 1 · Morning Quick',
    description:
      'Flattened rice tempered with mustard seeds, peanuts, curry leaves, lemon, and a cup of ginger chai.',
    ingredients: ['flattened rice', 'onion', 'peanuts', 'curry leaves', 'lemon', 'ginger chai'],
    tags: ['light', 'quick', 'morning', 'combo', 'budget'],
    image:
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'egg-bhurji-pav',
    name: 'Campus Egg Bhurji Pav',
    category: 'breakfast',
    price: 70,
    prepTime: 7,
    isVeg: false,
    isPopular: true,
    rating: 4.7,
    counter: 'Counter 2 · Hot Griddle',
    description:
      'Buttery toasted pav served alongside spiced street-style scrambled eggs with onions, tomatoes & herbs.',
    ingredients: ['eggs', 'butter pav', 'onion', 'tomato', 'green chilli', 'coriander'],
    tags: ['protein', 'street style', 'spicy', 'egg', 'breakfast'],
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'paneer-tikka-bowl',
    name: 'Paneer Tikka Rice Bowl',
    category: 'meals',
    price: 135,
    prepTime: 12,
    isVeg: true,
    isPopular: true,
    rating: 4.9,
    counter: 'Counter 3 · Main Kitchen',
    description:
      'Char-grilled paneer cubes over fragrant jeera rice with smoky makhani drizzle and pickled onions.',
    ingredients: ['paneer', 'jeera rice', 'makhani gravy', 'capsicum', 'pickled onion'],
    tags: ['protein', 'lunch', 'rich', 'bestseller', 'bowl'],
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chicken-biryani-box',
    name: 'Hyderabadi Chicken Biryani',
    category: 'meals',
    price: 160,
    prepTime: 14,
    isVeg: false,
    isPopular: true,
    rating: 4.9,
    counter: 'Counter 3 · Main Kitchen',
    description:
      'Slow-cooked spiced chicken layered with saffron basmati rice, crispy birista, and cool mint raita.',
    ingredients: ['chicken', 'basmati rice', 'saffron', 'fried onion', 'mint raita'],
    tags: ['biryani', 'spicy', 'lunch', 'protein', 'bestseller'],
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rajma-chawal-bowl',
    name: 'Homestyle Rajma Chawal',
    category: 'meals',
    price: 105,
    prepTime: 9,
    isVeg: true,
    isPopular: false,
    rating: 4.7,
    counter: 'Counter 3 · Main Kitchen',
    description:
      'Slow-simmered Punjabi red kidney bean curry served over steamed basmati rice with kachumber salad.',
    ingredients: ['rajma', 'kidney beans', 'basmati rice', 'tomato gravy', 'kachumber salad'],
    tags: ['comfort food', 'homestyle', 'lunch', 'quick', 'bowl'],
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-hakka-noodles',
    name: 'Wok Tossed Hakka Noodles',
    category: 'meals',
    price: 110,
    prepTime: 10,
    isVeg: true,
    isPopular: false,
    rating: 4.5,
    counter: 'Counter 2 · Wok Express',
    description:
      'Smoky wok-tossed noodles with crunchy bell peppers, cabbage, spring onions, and chilli-garlic sauce.',
    ingredients: ['noodles', 'bell pepper', 'cabbage', 'spring onion', 'garlic', 'soy sauce'],
    tags: ['indo-chinese', 'wok', 'spicy', 'savory'],
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-sandwich',
    name: 'Veg Sandwich',
    category: 'snacks',
    price: 60,
    prepTime: 8,
    isVeg: true,
    isPopular: true,
    rating: 4.7,
    counter: 'Counter 1 · Express Toast',
    description:
      'Freshly prepared sandwich filled with vegetables, cheese and flavorful sauces.',
    ingredients: ['bread', 'cucumber', 'tomato', 'onion', 'cheese', 'green chutney'],
    tags: ['sandwich', 'veg', 'cheese', 'quick snack', 'grilled sandwich'],
    image:
      'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'peri-peri-wrap',
    name: 'Peri-Peri Paneer Roll',
    category: 'snacks',
    price: 95,
    prepTime: 7,
    isVeg: true,
    isPopular: true,
    rating: 4.8,
    counter: 'Counter 2 · Hot Griddle',
    description:
      'Warm flaky paratha wrapped around spicy peri-peri paneer, crunchy slaw, and garlic mayo.',
    ingredients: ['paneer', 'paratha', 'peri-peri spice', 'cabbage slaw', 'garlic mayo'],
    tags: ['roll', 'wrap', 'spicy', 'quick', 'grab and go'],
    image:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chicken-tikka-sandwich',
    name: 'Smoky Chicken Club Toastie',
    category: 'snacks',
    price: 115,
    prepTime: 8,
    isVeg: false,
    isPopular: false,
    rating: 4.7,
    counter: 'Counter 2 · Express Toast',
    description:
      'Toasted sourdough layered with pulled tikka chicken, cheddar melt, lettuce, and pepper mayo.',
    ingredients: ['chicken tikka', 'sourdough bread', 'cheddar cheese', 'lettuce', 'mayo'],
    tags: ['sandwich', 'grilled', 'protein', 'quick'],
    image:
      'https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bombay-grill-sandwich',
    name: 'Bombay Cheese Grill Sandwich',
    category: 'snacks',
    price: 85,
    prepTime: 6,
    isVeg: true,
    isPopular: false,
    rating: 4.6,
    counter: 'Counter 1 · Express Toast',
    description:
      'Triple-layered toasted sandwich with spiced potato, mint chutney, veggies, and melted cheddar.',
    ingredients: ['bread', 'cheddar cheese', 'potato', 'mint chutney', 'cucumber', 'tomato'],
    tags: ['cheesy', 'grilled', 'street style', 'quick', 'crispy'],
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'samosa-chutney-duo',
    name: 'Punjabi Samosa Duo (2 pcs)',
    category: 'snacks',
    price: 40,
    prepTime: 4,
    isVeg: true,
    isPopular: true,
    rating: 4.8,
    counter: 'Counter 1 · Express Snack',
    description:
      'Crisp golden pastry filled with spiced potatoes & peas, served with tamarind and mint chutneys.',
    ingredients: ['potato', 'green peas', 'pastry', 'tamarind chutney', 'mint chutney'],
    tags: ['crispy', 'budget', 'classic', 'tea-time', 'instant'],
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cold-coffee-bistro',
    name: 'Thick Campus Cold Coffee',
    category: 'beverages',
    price: 65,
    prepTime: 4,
    isVeg: true,
    isPopular: true,
    rating: 4.9,
    counter: 'Counter 4 · Juice & Brew',
    description:
      'Chilled espresso blended with creamy milk, cocoa dust, and a scoop of vanilla ice cream.',
    ingredients: ['espresso', 'milk', 'cocoa', 'vanilla ice cream', 'ice'],
    tags: ['chilled', 'caffeine', 'creamy', 'bestseller', 'quick'],
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'masala-chai-kulhad',
    name: 'Adrak Masala Chai',
    category: 'beverages',
    price: 25,
    prepTime: 3,
    isVeg: true,
    isPopular: false,
    rating: 4.8,
    counter: 'Counter 4 · Juice & Brew',
    description:
      'Freshly brewed Assam tea simmered with crushed ginger, green cardamom, and creamy milk.',
    ingredients: ['assam tea', 'ginger', 'cardamom', 'milk', 'sugar'],
    tags: ['hot', 'tea', 'budget', 'instant', 'refreshing'],
    image:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mango-lassi-cup',
    name: 'Alphonso Mango Lassi',
    category: 'beverages',
    price: 60,
    prepTime: 3,
    isVeg: true,
    isPopular: false,
    rating: 4.7,
    counter: 'Counter 4 · Juice & Brew',
    description:
      'Smooth chilled yogurt blended with sweet Alphonso mango pulp and a pinch of cardamom.',
    ingredients: ['yogurt', 'alphonso mango', 'cardamom', 'milk'],
    tags: ['chilled', 'sweet', 'fruity', 'refreshing', 'quick'],
    image:
      'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'choco-brownie-warm',
    name: 'Warm Walnut Choco Brownie',
    category: 'desserts',
    price: 75,
    prepTime: 4,
    isVeg: true,
    isPopular: false,
    rating: 4.8,
    counter: 'Counter 4 · Bakery Bar',
    description:
      'Fudgy dark chocolate brownie warmed to order with roasted walnuts and rich cocoa drizzle.',
    ingredients: ['dark chocolate', 'walnuts', 'cocoa', 'butter'],
    tags: ['sweet', 'chocolate', 'warm', 'bakery', 'quick'],
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gulab-jamun-warm',
    name: 'Hot Gulab Jamun (2 pcs)',
    category: 'desserts',
    price: 50,
    prepTime: 3,
    isVeg: true,
    isPopular: false,
    rating: 4.9,
    counter: 'Counter 4 · Bakery Bar',
    description:
      'Soft melt-in-mouth khoya dumplings soaked in warm saffron and rose-cardamom sugar syrup.',
    ingredients: ['khoya', 'saffron', 'cardamom', 'rose water', 'sugar syrup'],
    tags: ['indian sweet', 'warm', 'classic', 'quick', 'budget'],
    image:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=800&q=80',
  },
]

export function formatCurrency(amount) {
  return `₹${amount}`
}
