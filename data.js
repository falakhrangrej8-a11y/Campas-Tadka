/* =========================================================
   CAMPUS TADKA (SCCT) — menu & coupon data
   Edit this file to change items, prices, extras, option groups
   or coupons. Prices are in INR (₹).

   Item shape:
   {
     id, name, desc, price, tags: [], emoji: "🍛",
     extras: [ { id, name, price } ]                 // optional checkbox add-ons
     optionGroups: [                                   // optional required choices
       { id, label, options: [ { id, name, priceDelta } ], default }
     ]
   }
   A negative priceDelta is a discount against the base price (e.g. a
   smaller plain version of a dish). optionGroups are shown as pills and
   one choice per group is required (a default is pre-selected).
   ========================================================= */

// Reusable option groups -----------------------------------

const SIZE_OPTIONS = {
  id: "size",
  label: "Choose a size",
  default: "small",
  options: [
    { id: "small", name: "Small", priceDelta: 0 },
    { id: "medium", name: "Medium", priceDelta: 10 },
    { id: "large", name: "Large", priceDelta: 20 },
  ],
};

const ICE_OPTIONS = {
  id: "ice",
  label: "Ice cubes?",
  default: "with-ice",
  options: [
    { id: "with-ice", name: "With ice cubes", priceDelta: 0 },
    { id: "without-ice", name: "Without ice cubes", priceDelta: 0 },
  ],
};

const SPICE_LEVEL_OPTIONS = {
  id: "spice",
  label: "Spice level",
  default: "medium",
  options: [
    { id: "mild", name: "Mild", priceDelta: 0 },
    { id: "medium", name: "Medium", priceDelta: 0 },
    { id: "spicy", name: "Extra Spicy", priceDelta: 0 },
  ],
};

const DESSERT_STYLE_CHOCO_OPTIONS = {
  id: "style",
  label: "How would you like it?",
  default: "classic",
  options: [
    { id: "classic", name: "Classic, as is", priceDelta: 0 },
    { id: "choco-dip", name: "With chocolate dip", priceDelta: 10 },
  ],
};

const DESSERT_STYLE_MALAI_OPTIONS = {
  id: "style",
  label: "How would you like it?",
  default: "classic",
  options: [
    { id: "classic", name: "Classic, as is", priceDelta: 0 },
    { id: "malai-dip", name: "With malai dip", priceDelta: 10 },
  ],
};

const DESSERT_HEAT_EXTRA = { id: "serve-hot", name: "Serve hot (microwaved a few seconds)", price: 0 };

// Menu --------------------------------------------------------

const MENU = [
  {
    id: "meals",
    title: "Meals",
    icon: "🍛",
    note: "Full plates to fill you up between classes.",
    items: [
      {
        id: "idli-vada",
        name: "Idli & Medu Vada",
        desc: "Soft idlis and crisp medu vadas with sambar and coconut chutney.",
        price: 40,
        tags: [],
        emoji: "🍘",
        extras: [
          { id: "extra-sambar", name: "Extra sambar", price: 5 },
          { id: "extra-chutney", name: "Extra chutney", price: 5 },
        ],
        optionGroups: [
          {
            id: "portion",
            label: "Choose your portion",
            default: "combo",
            options: [
              { id: "idli-only", name: "Idli Only (4 pcs)", priceDelta: -10 },
              { id: "vada-only", name: "Vada Only (4 pcs)", priceDelta: -5 },
              { id: "combo", name: "Idli + Vada Combo", priceDelta: 0 },
            ],
          },
        ],
      },
      {
        id: "sabji-puri",
        name: "Sabji with Puri",
        desc: "4 fluffy puris with a vegetable sabji of your choice.",
        price: 35,
        tags: [],
        emoji: "🫓",
        extras: [{ id: "extra-puri", name: "2 extra puris", price: 10 }],
        optionGroups: [
          {
            id: "sabji",
            label: "Choose your sabji",
            default: "mixed-veg",
            options: [
              { id: "mixed-veg", name: "Mixed Veg", priceDelta: 0 },
              { id: "aloo", name: "Aloo Sabji", priceDelta: 0 },
              { id: "chana", name: "Chana Masala", priceDelta: 5 },
            ],
          },
        ],
      },
      {
        id: "dal-rice",
        name: "Dal Rice Thali",
        desc: "Steamed rice with dal of your choice, mango pickle and papad.",
        price: 50,
        tags: [],
        emoji: "🍚",
        extras: [
          { id: "extra-papad", name: "Extra papad", price: 5 },
          { id: "extra-pickle", name: "Extra pickle", price: 5 },
        ],
        optionGroups: [
          {
            id: "dal",
            label: "Choose your dal",
            default: "tadka",
            options: [
              { id: "tadka", name: "Dal Tadka", priceDelta: 0 },
              { id: "fry", name: "Dal Fry", priceDelta: 5 },
              { id: "makhani", name: "Dal Makhani", priceDelta: 15 },
            ],
          },
        ],
      },
      {
        id: "dosa",
        name: "Dosa",
        desc: "Crisp rice crepe, served with sambar & chutney.",
        price: 40,
        tags: ["Bestseller"],
        emoji: "🌯",
        extras: [
          { id: "extra-chutney-md", name: "Extra chutney", price: 5 },
          { id: "extra-ghee", name: "Extra ghee roast", price: 10 },
        ],
        optionGroups: [
          {
            id: "type",
            label: "Choose your dosa",
            default: "masala",
            options: [
              { id: "plain", name: "Plain Dosa", priceDelta: -5 },
              { id: "masala", name: "Masala Dosa", priceDelta: 5 },
              { id: "onion", name: "Onion Dosa", priceDelta: 10 },
              { id: "cheese", name: "Cheese Dosa", priceDelta: 20 },
            ],
          },
        ],
      },
      {
        id: "paneer-tikka",
        name: "Paneer Tikka",
        desc: "Char-grilled paneer cubes marinated in tandoori spices.",
        price: 70,
        tags: [],
        emoji: "🍢",
        extras: [
          { id: "extra-mint-chutney", name: "Extra mint chutney", price: 5 },
          { id: "extra-masala-pt", name: "Extra tikka masala", price: 10 },
        ],
        optionGroups: [SPICE_LEVEL_OPTIONS],
      },
    ],
  },
  {
    id: "chinese",
    title: "Chinese Corner",
    icon: "🥡",
    note: "Wok-tossed favourites — noodles, soups and rice.",
    items: [
      {
        id: "veg-noodles",
        name: "Veg Hakka Noodles",
        desc: "Stir-fried noodles with crunchy vegetables.",
        price: 55,
        tags: ["Bestseller"],
        emoji: "🍜",
        extras: [{ id: "extra-veggies", name: "Extra vegetables", price: 10 }],
        optionGroups: [SPICE_LEVEL_OPTIONS],
      },
      {
        id: "veg-manchurian",
        name: "Veg Manchurian",
        desc: "Crisp vegetable balls tossed in a tangy Indo-Chinese sauce.",
        price: 45,
        tags: [],
        emoji: "🥘",
        extras: [],
        optionGroups: [
          {
            id: "style",
            label: "Dry or gravy?",
            default: "dry",
            options: [
              { id: "dry", name: "Dry", priceDelta: 0 },
              { id: "gravy", name: "Gravy", priceDelta: 10 },
            ],
          },
          SPICE_LEVEL_OPTIONS,
        ],
      },
      {
        id: "manchow-soup",
        name: "Manchow Soup",
        desc: "Spicy vegetable soup topped with crunchy noodles.",
        price: 40,
        tags: [],
        emoji: "🍲",
        extras: [{ id: "extra-crispy", name: "Extra crispy noodles", price: 5 }],
        optionGroups: [SPICE_LEVEL_OPTIONS],
      },
      {
        id: "pasta",
        name: "Pasta",
        desc: "Penne pasta tossed in a sauce of your choice.",
        price: 55,
        tags: [],
        emoji: "🍝",
        extras: [{ id: "extra-cheese-pasta", name: "Extra cheese", price: 10 }],
        optionGroups: [
          {
            id: "sauce",
            label: "Choose your sauce",
            default: "red",
            options: [
              { id: "red", name: "Red (Tomato)", priceDelta: 0 },
              { id: "pink", name: "Pink (Mixed)", priceDelta: 10 },
              { id: "white", name: "White (Alfredo)", priceDelta: 15 },
            ],
          },
        ],
      },
      {
        id: "chicken-fried-rice",
        name: "Chicken Fried Rice",
        desc: "Wok-tossed rice with diced chicken and spring onion.",
        price: 80,
        tags: ["Non-Veg"],
        emoji: "🍛",
        extras: [
          { id: "extra-chicken", name: "Extra chicken", price: 20 },
          { id: "extra-egg", name: "Add a fried egg", price: 10 },
        ],
        optionGroups: [SPICE_LEVEL_OPTIONS],
      },
    ],
  },
  {
    id: "streetfood",
    title: "Street Food & Pav",
    icon: "🌶️",
    note: "The canteen's most-ordered plates — quick, spicy, and filling.",
    items: [
      {
        id: "vada-pav",
        name: "Vada Pav",
        desc: "Spiced potato vada in a soft pav with dry garlic chutney.",
        price: 20,
        tags: ["Bestseller"],
        emoji: "🥙",
        extras: [
          { id: "extra-chutney-vp", name: "Extra chutney", price: 5 },
          { id: "extra-fried-chilli", name: "Fried green chilli", price: 5 },
        ],
      },
      {
        id: "samosa-pav",
        name: "Samosa Pav",
        desc: "Crushed samosa in a pav, topped with chutneys and sev.",
        price: 25,
        tags: [],
        emoji: "🥟",
        extras: [{ id: "extra-sev", name: "Extra sev", price: 5 }],
      },
      {
        id: "pav-bhaji",
        name: "Pav Bhaji",
        desc: "Buttery mashed vegetable bhaji with two pav buns.",
        price: 50,
        tags: ["Bestseller"],
        emoji: "🍲",
        extras: [
          { id: "extra-butter", name: "Extra butter", price: 10 },
          { id: "extra-pav", name: "Extra pav (2 pcs)", price: 10 },
        ],
      },
      {
        id: "sabudana-vada",
        name: "Sabudana Vada",
        desc: "4 crisp sago & peanut vadas with green chutney.",
        price: 30,
        tags: [],
        emoji: "🧆",
        extras: [{ id: "extra-chutney-sv", name: "Extra chutney", price: 5 }],
      },
      {
        id: "sandwich",
        name: "Grilled Sandwich",
        desc: "Grilled bread with a filling of your choice.",
        price: 35,
        tags: [],
        emoji: "🥪",
        extras: [{ id: "grilled-extra", name: "Extra grilled & crispy", price: 5 }],
        optionGroups: [
          {
            id: "filling",
            label: "Choose your filling",
            default: "cheese",
            options: [
              { id: "veg-mix", name: "Veg Mix (no cheese)", priceDelta: 0 },
              { id: "cheese", name: "Cheese", priceDelta: 5 },
              { id: "corn", name: "Sweet Corn", priceDelta: 10 },
              { id: "paneer", name: "Paneer", priceDelta: 15 },
              { id: "club", name: "Club (double layer)", priceDelta: 20 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    icon: "☕",
    note: "Hot favourites, canned drinks and more — pick your flavour and size.",
    items: [
      {
        id: "chai",
        name: "Chai",
        desc: "Classic spiced canteen chai.",
        price: 10,
        tags: [],
        emoji: "🍵",
        extras: [{ id: "extra-strong", name: "Extra strong", price: 0 }],
        optionGroups: [
          {
            id: "type",
            label: "Choose your chai",
            default: "masala",
            options: [
              { id: "masala", name: "Masala Chai", priceDelta: 0 },
              { id: "ginger", name: "Ginger Chai", priceDelta: 0 },
              { id: "elaichi", name: "Elaichi Chai", priceDelta: 5 },
            ],
          },
          SIZE_OPTIONS,
        ],
      },
      {
        id: "coffee",
        name: "Coffee",
        desc: "Hot coffee, made your way.",
        price: 15,
        tags: [],
        emoji: "☕",
        extras: [],
        optionGroups: [
          {
            id: "type",
            label: "Choose your coffee",
            default: "filter",
            options: [
              { id: "filter", name: "Filter Coffee", priceDelta: 0 },
              { id: "black", name: "Black Coffee", priceDelta: 0 },
              { id: "cappuccino", name: "Cappuccino", priceDelta: 10 },
            ],
          },
          SIZE_OPTIONS,
        ],
      },
      {
        id: "cold-coffee",
        name: "Cold Coffee",
        desc: "Chilled and blended with ice cream.",
        price: 30,
        tags: [],
        emoji: "🥤",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "classic",
            options: [
              { id: "classic", name: "Classic", priceDelta: 0 },
              { id: "chocolate", name: "Chocolate", priceDelta: 5 },
              { id: "hazelnut", name: "Hazelnut", priceDelta: 10 },
            ],
          },
          SIZE_OPTIONS,
        ],
      },
      {
        id: "cold-drink",
        name: "Canned Soft Drink",
        desc: "Chilled canned soft drink — pick your flavour.",
        price: 20,
        tags: [],
        emoji: "🥤",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "coca-cola",
            options: [
              { id: "coca-cola", name: "Coca-Cola", priceDelta: 0 },
              { id: "coke-zero", name: "Coke Zero", priceDelta: 0 },
              { id: "diet-coke", name: "Diet Coke", priceDelta: 0 },
              { id: "sprite", name: "Sprite", priceDelta: 0 },
              { id: "fanta", name: "Fanta", priceDelta: 0 },
              { id: "thums-up", name: "Thums Up", priceDelta: 0 },
              { id: "limca", name: "Limca", priceDelta: 0 },
            ],
          },
          SIZE_OPTIONS,
          ICE_OPTIONS,
        ],
      },
      {
        id: "monster",
        name: "Monster Energy",
        desc: "Canned energy drink — pick your flavour.",
        price: 110,
        tags: [],
        emoji: "🥫",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "original",
            options: [
              { id: "original", name: "Original (Green)", priceDelta: 0 },
              { id: "ultra", name: "Ultra (White)", priceDelta: 0 },
              { id: "mango-loco", name: "Mango Loco", priceDelta: 10 },
            ],
          },
        ],
      },
      {
        id: "mojito",
        name: "Mojito",
        desc: "Minty, fizzy and refreshing.",
        price: 35,
        tags: ["Refreshing"],
        emoji: "🍹",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "classic-mint",
            options: [
              { id: "classic-mint", name: "Classic Mint", priceDelta: 0 },
              { id: "green-apple", name: "Green Apple", priceDelta: 5 },
              { id: "watermelon", name: "Watermelon", priceDelta: 5 },
              { id: "blue-lagoon", name: "Blue Lagoon", priceDelta: 5 },
            ],
          },
          SIZE_OPTIONS,
          ICE_OPTIONS,
        ],
      },
    ],
  },
  {
    id: "munchies",
    title: "Munchies",
    icon: "🍕",
    note: "Pizza, burgers and more, for when you want something bigger.",
    items: [
      {
        id: "pizza",
        name: "Pizza",
        desc: "Wood-fired base with the topping of your choice.",
        price: 90,
        tags: ["Bestseller"],
        emoji: "🍕",
        extras: [{ id: "extra-cheese-pizza", name: "Extra cheese burst", price: 15 }],
        optionGroups: [
          {
            id: "topping",
            label: "Choose your topping",
            default: "margherita",
            options: [
              { id: "margherita", name: "Margherita (Cheese & Tomato)", priceDelta: 0 },
              { id: "corn-cheese", name: "Corn & Cheese", priceDelta: 15 },
              { id: "veggie", name: "Veggie Supreme", priceDelta: 20 },
              { id: "paneer", name: "Paneer Tikka", priceDelta: 25 },
            ],
          },
          {
            id: "size",
            label: "Choose a size",
            default: "small",
            options: [
              { id: "small", name: "Small", priceDelta: 0 },
              { id: "medium", name: "Medium", priceDelta: 40 },
              { id: "large", name: "Large", priceDelta: 80 },
            ],
          },
        ],
      },
      {
        id: "burger",
        name: "Burger",
        desc: "A toasted bun with the patty of your choice.",
        price: 60,
        tags: [],
        emoji: "🍔",
        extras: [
          { id: "extra-cheese-burger", name: "Extra cheese slice", price: 10 },
          { id: "extra-mayo", name: "Extra mayo", price: 0 },
        ],
        optionGroups: [
          {
            id: "patty",
            label: "Choose your patty",
            default: "veg",
            options: [
              { id: "veg", name: "Veg Patty", priceDelta: 0 },
              { id: "aloo-tikki", name: "Aloo Tikki", priceDelta: 0 },
              { id: "paneer", name: "Paneer Patty", priceDelta: 15 },
              { id: "chicken", name: "Chicken Patty", priceDelta: 25 },
            ],
          },
        ],
      },
      {
        id: "fries",
        name: "French Fries",
        desc: "Crisp golden fries, tossed in a flavour of your choice.",
        price: 40,
        tags: [],
        emoji: "🍟",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "classic",
            options: [
              { id: "classic", name: "Classic Salted", priceDelta: 0 },
              { id: "peri-peri", name: "Peri Peri", priceDelta: 5 },
              { id: "cheese", name: "Cheese", priceDelta: 10 },
            ],
          },
        ],
      },
      {
        id: "garlic-bread",
        name: "Garlic Bread",
        desc: "Toasted bread with garlic butter, 4 pieces.",
        price: 50,
        tags: [],
        emoji: "🥖",
        extras: [{ id: "extra-cheese-dip", name: "Add cheese dip", price: 10 }],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    icon: "🍨",
    note: "Pick a flavour or style, and ask for it hot if you'd like it microwaved.",
    items: [
      { id: "gulab-jamun", name: "Gulab Jamun (2 pcs)", desc: "Soft, syrup-soaked milk dumplings.", price: 25, tags: [], emoji: "🍡", extras: [DESSERT_HEAT_EXTRA], optionGroups: [DESSERT_STYLE_MALAI_OPTIONS] },
      { id: "rasmalai", name: "Rasmalai (2 pcs)", desc: "Cottage-cheese discs in sweet saffron milk.", price: 35, tags: [], emoji: "🍮", extras: [DESSERT_HEAT_EXTRA], optionGroups: [DESSERT_STYLE_MALAI_OPTIONS] },
      {
        id: "ice-cream",
        name: "Ice Cream Cup",
        desc: "Pick your favourite flavour.",
        price: 30,
        tags: [],
        emoji: "🍨",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "vanilla",
            options: [
              { id: "vanilla", name: "Vanilla", priceDelta: 0 },
              { id: "chocolate", name: "Chocolate", priceDelta: 0 },
              { id: "strawberry", name: "Strawberry", priceDelta: 0 },
              { id: "butterscotch", name: "Butterscotch", priceDelta: 5 },
            ],
          },
          DESSERT_STYLE_CHOCO_OPTIONS,
        ],
      },
      { id: "donuts", name: "Donuts", desc: "Soft glazed donuts, 2 pieces.", price: 30, tags: [], emoji: "🍩", extras: [DESSERT_HEAT_EXTRA], optionGroups: [DESSERT_STYLE_CHOCO_OPTIONS] },
      { id: "brownie", name: "Brownie", desc: "Fudgy chocolate brownie square.", price: 45, tags: ["Bestseller"], emoji: "🍫", extras: [DESSERT_HEAT_EXTRA], optionGroups: [DESSERT_STYLE_CHOCO_OPTIONS] },
      {
        id: "lava-cake",
        name: "Lava Cake",
        desc: "Warm chocolate cake with a molten centre.",
        price: 55,
        tags: ["Bestseller"],
        emoji: "🍰",
        extras: [{ id: "extra-icecream-lc", name: "Add a scoop of vanilla ice cream", price: 15 }],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "chocolate",
            options: [
              { id: "chocolate", name: "Chocolate", priceDelta: 0 },
              { id: "choco-hazelnut", name: "Choco-Hazelnut", priceDelta: 10 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "packaged",
    title: "Packaged Snacks",
    icon: "📦",
    note: "Preserved, ready-to-eat snacks for when you're in a hurry.",
    items: [
      {
        id: "chips",
        name: "Potato Chips",
        desc: "A sealed pack of crisp potato chips.",
        price: 20,
        tags: [],
        emoji: "🥨",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "classic-salted",
            options: [
              { id: "classic-salted", name: "Classic Salted", priceDelta: 0 },
              { id: "magic-masala", name: "Magic Masala", priceDelta: 0 },
              { id: "cream-onion", name: "Cream & Onion", priceDelta: 0 },
            ],
          },
        ],
      },
      {
        id: "kurkure",
        name: "Kurkure",
        desc: "A sealed pack of crunchy corn puffs.",
        price: 20,
        tags: [],
        emoji: "🌽",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "masala-munch",
            options: [
              { id: "masala-munch", name: "Masala Munch", priceDelta: 0 },
              { id: "green-chutney", name: "Green Chutney", priceDelta: 0 },
            ],
          },
        ],
      },
      {
        id: "biscuits",
        name: "Biscuits",
        desc: "A sealed pack of biscuits.",
        price: 10,
        tags: [],
        emoji: "🍪",
        extras: [],
        optionGroups: [
          {
            id: "type",
            label: "Choose a kind",
            default: "parle-g",
            options: [
              { id: "parle-g", name: "Parle-G", priceDelta: 0 },
              { id: "marie-gold", name: "Marie Gold", priceDelta: 0 },
              { id: "good-day", name: "Good Day", priceDelta: 5 },
              { id: "oreo", name: "Oreo", priceDelta: 10 },
            ],
          },
        ],
      },
      {
        id: "maggi",
        name: "Instant Noodles Cup",
        desc: "Ready-in-minutes instant noodles.",
        price: 30,
        tags: [],
        emoji: "🍜",
        extras: [{ id: "extra-egg-maggi", name: "Add an egg", price: 10 }],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "masala",
            options: [
              { id: "masala", name: "Masala", priceDelta: 0 },
              { id: "tomato", name: "Tomato", priceDelta: 0 },
            ],
          },
        ],
      },
      {
        id: "cup-noodles",
        name: "Cup Noodles",
        desc: "Instant cup noodles, ready to eat on the go.",
        price: 35,
        tags: [],
        emoji: "🥡",
        extras: [],
        optionGroups: [
          {
            id: "flavor",
            label: "Choose a flavour",
            default: "masala",
            options: [
              { id: "masala", name: "Masala", priceDelta: 0 },
              { id: "peri-peri", name: "Peri Peri", priceDelta: 0 },
            ],
          },
        ],
      },
    ],
  },
];

// Flat lookup: itemId -> { item, categoryTitle }
const MENU_INDEX = {};
MENU.forEach((cat) => {
  cat.items.forEach((item) => {
    MENU_INDEX[item.id] = { item, categoryTitle: cat.title };
  });
});

// Soft gradient background per category, used behind each item's emoji "image"
const CATEGORY_GRADIENTS = {
  meals: "linear-gradient(135deg,#FFE3EC,#FFC94D)",
  chinese: "linear-gradient(135deg,#DFF6EC,#4FBF95)",
  streetfood: "linear-gradient(135deg,#FFE3EC,#FF7AA2)",
  beverages: "linear-gradient(135deg,#E9E0FB,#B79CED)",
  munchies: "linear-gradient(135deg,#FFD9B0,#FF7AA2)",
  desserts: "linear-gradient(135deg,#FFE3EC,#FFC94D)",
  packaged: "linear-gradient(135deg,#DFF6EC,#B79CED)",
};

// Coupons -------------------------------------------------------

const COUPONS = {
  WELCOME10: { type: "percent", value: 10, label: "10% off your order", minOrder: 0 },
  CANTEEN50: { type: "flat", value: 50, label: "₹50 off on orders above ₹200", minOrder: 200 },
  TADKA20: { type: "percent", value: 20, label: "20% off, capped at ₹40", minOrder: 100, maxDiscount: 40 },
  SCCT123: { type: "flat", value: 30, label: "₹30 off for SCCT students", minOrder: 150 },
  OES15: { type: "percent", value: 15, label: "15% off, capped at ₹50", minOrder: 100, maxDiscount: 50 },
  SPECIAL06: { type: "flat", value: 60, label: "₹60 off on orders above ₹250", minOrder: 250 },
  ILOVECT: { type: "percent", value: 12, label: "12% off, with love from Campus Tadka", minOrder: 0 },
};
