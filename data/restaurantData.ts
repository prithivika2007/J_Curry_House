export interface MenuItem {
  id: string;
  name: string;
  tamilName: string;
  category:
    | "Signature"
    | "Veg Kulambu & Sides"
    | "Non-Veg Kulambu"
    | "Dry & Fry"
    | "Gravy & Masala"
    | "Meals & Combos"
    | "Tiffin & Rice";
  directPrice: number;
  aggregatorPrice?: number;
  description: string;
  image: string;
  isSignature?: boolean;
  isTodaySpecial?: boolean;
  spiceLevel: "Mild" | "Medium" | "Spicy";
  isVeg: boolean;
}

export interface Branch {
  id: string;
  type: "Head Office" | "Branch Office";
  name: string;
  area: string;
  address: string;
  pincode: string;
  phones: string[];
  whatsapp?: string;
  timings: string;
  serviceBadge: string;
  mapQuery: string;
}

export const BRAND_INFO = {
  name: "J CURRY HOUSE",
  tamilName: "ஜெ குழம்பு கடை",
  tagline: "Curry That Feels Like Home",
  subTagline: "Taste the Tradition • Home Made Food",
  serviceSummary: "No Dine-In • Takeaway & Delivery Available",
  whatsappCommunityLink: "https://chat.whatsapp.com/YOUR_COMMUNITY_INVITE_LINK",
  websiteOffer: {
    badge: "DIRECT WEBSITE EXCLUSIVE",
    title: "Save up to 35% vs Swiggy & Zomato + Special Website Takeaway & Delivery Perk!",
    subtitle:
      "Order directly through our website at authentic counter prices—no dine-in crowds, just fresh homestyle food for takeaway or delivery.",
  },
  whatsappOffer: {
    title: "Join J Curry House WhatsApp Community",
    tamilTitle: "ஜெ குழம்பு கடை வாட்ஸ்அப் - ல் 5% தள்ளுபடி",
    highlight: "Flat 5% OFF on orders above ₹400 + Exclusive Hourly Flash Discounts",
    perks: [
      "Flat 5% discount on orders above ₹400 (WhatsApp community members only)",
      "Hourly discounts & fresh batch updates shared directly in the community",
      "Daily 'Today's Special' & evening chutney variety updates",
    ],
  },
  footerNotes: [
    "மாலையில் சட்னி வகைகள் கிடைக்கும் (Fresh evening chutney varieties available)",
    "அனைத்து வித குழம்பு வகைகளும் கிடைக்கும் (All varieties of traditional kulambu available)",
    "ஆர்டரின் பெயரில் சிறந்த முறையில் செய்து தரப்படும் (Party & bulk orders undertaken on prior order)",
  ],
};

export const BRANCHES: Branch[] = [
  {
    id: "ho-kesavan-nagar",
    type: "Head Office",
    name: "Kesavan Nagar (Head Office)",
    area: "Kesavan Nagar, Trichy",
    address: "No. 27/1, Kesavan Nagar, Tiruchirappalli",
    pincode: "620 020",
    phones: ["70105 35899", "97894 70386", "87789 40950"],
    whatsapp: "917010535899",
    timings: "7:30 AM – 10:00 PM • Takeaway & Delivery (No Dine-In)",
    serviceBadge: "Takeaway & Delivery",
    mapQuery: "https://maps.google.com/?q=Kesavan+Nagar+Trichy+620020",
  },
  {
    id: "bo-ukt-malai",
    type: "Branch Office",
    name: "U.K.T. Malai Branch",
    area: "Shanmuga Nagar, U.K.T. Malai",
    address:
      "No. 34, Ganapathy Nagar, 2nd Cross, Shanmuga Nagar, Auto Stand Road, U.K.T. Malai, Tiruchirappalli",
    pincode: "620 102",
    phones: ["0431-3155310", "+91 93459 40950", "94420 11272"],
    whatsapp: "919442011272",
    timings: "7:30 AM – 10:00 PM • Takeaway & Delivery (No Dine-In)",
    serviceBadge: "Takeaway & Delivery",
    mapQuery: "https://maps.google.com/?q=Shanmuga+Nagar+UKT+Malai+Trichy+620102",
  },
  {
    id: "bo-thillai-nagar",
    type: "Branch Office",
    name: "Thillai Nagar Branch",
    area: "24th Street, Thillai Nagar",
    address: "No. D/6/2, 24th Street, Thillai Nagar, Tiruchirappalli",
    pincode: "620 018",
    phones: ["0431-3156567", "97894 70386", "+91 94420 11272"],
    whatsapp: "919442011272",
    timings: "7:30 AM – 10:00 PM • Takeaway & Delivery (No Dine-In)",
    serviceBadge: "Takeaway & Delivery",
    mapQuery: "https://maps.google.com/?q=24th+Street+Thillai+Nagar+Trichy+620018",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "crab-masala",
    name: "Signature Nandu Masala (Crab)",
    tamilName: "நண்டு மசாலா",
    category: "Signature",
    directPrice: 130,
    aggregatorPrice: 180,
    description:
      "Fresh coastal crab slow-simmered in freshly ground black pepper, fennel, shallots, and homestyle roasted spices.",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    isSignature: true,
    isTodaySpecial: true,
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "prawns-thokku",
    name: "Signature Eral Thokku (Prawns)",
    tamilName: "இறால் தொக்கு",
    category: "Signature",
    directPrice: 130,
    aggregatorPrice: 190,
    description:
      "Juicy, tender prawns tossed in a rich, caramelized onion-tomato masala infused with curry leaves and gingelly oil.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    isSignature: true,
    isTodaySpecial: true,
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "prawn-65",
    name: "Crispy Prawn 65",
    tamilName: "இறால் 65",
    category: "Signature",
    directPrice: 140,
    aggregatorPrice: 160,
    description:
      "Golden-fried marinated prawns crackling with fried curry leaves, green chillies, and house spice dust.",
    image:
      "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=900&q=80",
    isSignature: true,
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "mutton-kulambu",
    name: "Traditional Mutton Kulambu",
    tamilName: "மட்டன் குழம்பு",
    category: "Non-Veg Kulambu",
    directPrice: 170,
    aggregatorPrice: 230,
    description: "Tender bone-in mutton cooked in authentic Trichy-style roasted coconut and coriander gravy.",
    image:
      "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=900&q=80",
    isTodaySpecial: true,
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "chicken-kulambu",
    name: "Homestyle Chicken Kulambu",
    tamilName: "சிக்கன் குழம்பு",
    category: "Non-Veg Kulambu",
    directPrice: 80,
    aggregatorPrice: 128,
    description: "Aromatic country-style chicken curry made with hand-ground spices just like home.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "meen-kulambu",
    name: "Tangy Meen Kulambu (Fish Curry)",
    tamilName: "மீன் குழம்பு",
    category: "Non-Veg Kulambu",
    directPrice: 70,
    aggregatorPrice: 130,
    description: "Tamarind-rich coastal fish curry tempered with fenugreek, garlic, and shallots.",
    image:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "chicken-kola-urundai",
    name: "Chicken Kola Urundai",
    tamilName: "சிக்கன் கோலா உருண்டை",
    category: "Dry & Fry",
    directPrice: 100,
    description: "Crisp on the outside, melt-in-mouth spiced minced chicken meatballs.",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    isTodaySpecial: true,
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "meen-varuval",
    name: "Tawa Meen Varuval (Fish Fry)",
    tamilName: "மீன் வறுவல்",
    category: "Dry & Fry",
    directPrice: 50,
    aggregatorPrice: 100,
    description: "Marinated fish slice pan-seared with red chilli paste, turmeric, and lemon.",
    image:
      "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "mutton-chukka",
    name: "Pepper Mutton Chukka",
    tamilName: "மட்டன் சுக்கா",
    category: "Gravy & Masala",
    directPrice: 190,
    aggregatorPrice: 270,
    description: "Slow-roasted dry mutton tossed with crushed black pepper and caramelized shallots.",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "chettinad-chicken",
    name: "Chettinad Chicken Masala",
    tamilName: "செட்டிநாடு சிக்கன்",
    category: "Gravy & Masala",
    directPrice: 120,
    aggregatorPrice: 160,
    description: "Fiery Chettinad spice blend roasted with kalpasi, star anise, and tender chicken.",
    image:
      "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "paruppu-urundai-kulambu",
    name: "Paruppu Urundai Kulambu",
    tamilName: "பருப்பு உருண்டை குழம்பு",
    category: "Veg Kulambu & Sides",
    directPrice: 60,
    aggregatorPrice: 96,
    description: "Steamed spiced lentil dumplings simmered in tangy tamarind-coconut gravy.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    isTodaySpecial: true,
    spiceLevel: "Medium",
    isVeg: true,
  },
  {
    id: "vatha-kulambu",
    name: "Traditional Vatha Kulambu",
    tamilName: "வத்த குழம்பு",
    category: "Veg Kulambu & Sides",
    directPrice: 30,
    aggregatorPrice: 55,
    description: "Rich, tangy sundakkai & manathakkali vathal gravy tempered in pure gingelly oil.",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Medium",
    isVeg: true,
  },
  {
    id: "sambar",
    name: "Homestyle Arachuvitta Sambar",
    tamilName: "சாம்பார்",
    category: "Veg Kulambu & Sides",
    directPrice: 30,
    aggregatorPrice: 55,
    description: "Farm-fresh vegetables and toor dal simmered with freshly roasted sambar spices.",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "rasam",
    name: "Pepper Garlic Rasam",
    tamilName: "ரசம்",
    category: "Veg Kulambu & Sides",
    directPrice: 30,
    aggregatorPrice: 50,
    description: "Soothing, aromatic tomato-tamarind broth infused with crushed pepper, cumin, and garlic.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "veg-kurma",
    name: "Special Veg Kurma",
    tamilName: "குருமா",
    category: "Veg Kulambu & Sides",
    directPrice: 60,
    description: "Creamy coconut-cashew vegetable gravy ideal for chapathi, parotta, or ghee rice.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "kootu-poriyal",
    name: "Daily Kootu / Poriyal",
    tamilName: "கூட்டு / பொரியல்",
    category: "Veg Kulambu & Sides",
    directPrice: 30,
    aggregatorPrice: 55,
    description: "Fresh seasonal vegetable stir-fry tempered with mustard, urad dal, and grated coconut.",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "non-veg-meals",
    name: "Grand Non-Veg Saapadu",
    tamilName: "அசைவ சாப்பாடு",
    category: "Meals & Combos",
    directPrice: 150,
    aggregatorPrice: 210,
    description:
      "Steamed rice served with Chicken Kulambu, Meen Kulambu, Rasam, Poriyal, Buttermilk & Appalam.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "veg-meals",
    name: "Traditional Saiva Saapadu",
    tamilName: "சைவ சாப்பாடு",
    category: "Meals & Combos",
    directPrice: 100,
    aggregatorPrice: 165,
    description:
      "Wholesome homestyle meal with Rice, Sambar, Vatha Kulambu, Rasam, Kootu, Poriyal & Curd.",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "protein-idly",
    name: "Special Protein Idly (Set)",
    tamilName: "புரத இட்லி",
    category: "Tiffin & Rice",
    directPrice: 55,
    aggregatorPrice: 76,
    description: "Soft steamed multi-lentil protein idlies served with hot sambar and fresh evening chutneys.",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "ghee-rice-kushka",
    name: "Fragrant Ghee Rice / Kushka",
    tamilName: "நெய் சாதம் / குஸ்கா",
    category: "Tiffin & Rice",
    directPrice: 65,
    aggregatorPrice: 85,
    description: "Aromatic jeera samba rice cooked with pure ghee, whole spices, and fried cashews.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
];