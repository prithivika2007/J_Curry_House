export interface MenuItem {
  id: string;
  name: string;
  nameTa: string;
  category:
    | "Signature"
    | "Veg Kulambu & Sides"
    | "Non-Veg Kulambu"
    | "Dry & Fry"
    | "Gravy & Masala"
    | "Meals & Combos"
    | "Tiffin & Rice";
  categoryTa: string;
  directPrice: number;
  description: string;
  descriptionTa: string;
  image: string;
  isSignature?: boolean;
  isTodaySpecial?: boolean;
  spiceLevel: "Mild" | "Medium" | "Spicy";
  isVeg: boolean;
}

export interface Branch {
  id: string;
  type: "Head Office" | "Branch Office";
  typeTa: string;
  name: string;
  nameTa: string;
  address: string;
  addressTa: string;
  pincode: string;
  phones: string[];
  timings: string;
  timingsTa: string;
  serviceBadge: string;
  serviceBadgeTa: string;
  mapQuery: string;
}

export interface DiscountOffer {
  id: string;
  badge: string;
  badgeTa: string;
  title: string;
  titleTa: string;
  discountText: string;
  discountTextTa: string;
  description: string;
  descriptionTa: string;
  terms: string[];
  termsTa: string[];
  ctaLabel: string;
  ctaLabelTa: string;
  ctaHref: string;
  isWhatsAppOnly?: boolean;
}

export interface CateringPackage {
  id: string;
  name: string;
  nameTa: string;
  minGuests: number;
  pricePerPlate: number;
  tag: string;
  tagTa: string;
  highlights: string[];
  highlightsTa: string[];
}

export interface LunchBoxPlan {
  id: string;
  name: string;
  nameTa: string;
  price: number;
  cutOffTime: string;
  cutOffTimeTa: string;
  deliveryWindow: string;
  deliveryWindowTa: string;
  items: string[];
  itemsTa: string[];
  isVeg: boolean;
}

export interface SeasonalFruit {
  id: string;
  name: string;
  nameTa: string;
  unit: string;
  unitTa: string;
  price: number;
  availability: "Available Now" | "Pre-Book Harvest" | "Coming Soon";
  availabilityTa: string;
  origin: string;
  originTa: string;
  description: string;
  descriptionTa: string;
  image: string;
}

export const BRAND_INFO = {
  name: "J CURRY HOUSE",
  nameTa: "ஜெ குழம்பு கடை",
  tagline: "Curry That Feels Like Home",
  taglineTa: "வீட்டு சுவையில் குழம்பு",
  city: "Trichy",
  cityTa: "திருச்சி",
  whatsappCommunityLink: "https://chat.whatsapp.com/YOUR_COMMUNITY_INVITE_LINK",
  whatsappOffer: {
    title: "Join J Curry House WhatsApp Community",
    titleTa: "ஜெ குழம்பு கடை வாட்ஸ்அப் குழுவில் இணையுங்கள்",
    perks: [
      {
        en: "Flat 5% discount on orders above ₹400 (WhatsApp community members only)",
        ta: "₹400-க்கு மேல் ஆர்டர்களுக்கு 5% தள்ளுபடி (வாட்ஸ்அப் குழு உறுப்பினர்களுக்கு மட்டும்)",
      },
      {
        en: "Hourly flash discounts & fresh batch alerts shared in the community",
        ta: "மணி நேர சிறப்பு தள்ளுபடிகள் மற்றும் புதிய உணவு தகவல்கள் வாட்ஸ்அப் குழுவில் பகிரப்படும்",
      },
      {
        en: "Daily Today's Special & evening chutney variety updates",
        ta: "தினசரி சிறப்பு உணவுகள் மற்றும் மாலை சட்னி வகைகளின் விவரங்கள்",
      },
    ],
  },
  footerNotes: [
    {
      en: "Fresh evening chutney varieties available",
      ta: "மாலையில் சட்னி வகைகள் கிடைக்கும்",
    },
    {
      en: "All varieties of traditional kulambu available",
      ta: "அனைத்து வித குழம்பு வகைகளும் கிடைக்கும்",
    },
    {
      en: "Party & bulk orders undertaken on prior order",
      ta: "ஆர்டரின் பெயரில் சிறந்த முறையில் செய்து தரப்படும்",
    },
  ],
};

export const BRANCHES: Branch[] = [
  {
    id: "ho-kesavan-nagar",
    type: "Head Office",
    typeTa: "தலைமை அலுவலகம்",
    name: "Kesavan Nagar (Head Office)",
    nameTa: "கேசவன் நகர் (தலைமை அலுவலகம்)",
    address: "No. 27/1, Kesavan Nagar, Tiruchirappalli",
    addressTa: "எண். 27/1, கேசவன் நகர், திருச்சி",
    pincode: "620 020",
    phones: ["70105 35899", "97894 70386", "87789 40950"],
    timings: "7:30 AM – 10:00 PM • No Dine-In • Takeaway & Delivery",
    timingsTa: "காலை 7:30 – இரவு 10:00 • பார்சல் மற்றும் டெலிவரி மட்டும்",
    serviceBadge: "Takeaway & Delivery",
    serviceBadgeTa: "பார்சல் & டெலிவரி",
    mapQuery: "https://maps.google.com/?q=Kesavan+Nagar+Trichy+620020",
  },
  {
    id: "bo-ukt-malai",
    type: "Branch Office",
    typeTa: "கிளை அலுவலகம்",
    name: "U.K.T. Malai Branch",
    nameTa: "யு.கே.டி. மலை கிளை",
    address:
      "No. 34, Ganapathy Nagar, 2nd Cross, Shanmuga Nagar, Auto Stand Road, U.K.T. Malai, Tiruchirappalli",
    addressTa:
      "எண். 34, கணபதி நகர், 2-வது கிராஸ், சண்முகா நகர், ஆட்டோ ஸ்டாண்ட் ரோடு, யு.கே.டி. மலை, திருச்சி",
    pincode: "620 102",
    phones: ["0431-3155310", "+91 93459 40950", "94420 11272"],
    timings: "7:30 AM – 10:00 PM • No Dine-In • Takeaway & Delivery",
    timingsTa: "காலை 7:30 – இரவு 10:00 • பார்சல் மற்றும் டெலிவரி மட்டும்",
    serviceBadge: "Takeaway & Delivery",
    serviceBadgeTa: "பார்சல் & டெலிவரி",
    mapQuery: "https://maps.google.com/?q=Shanmuga+Nagar+UKT+Malai+Trichy+620102",
  },
  {
    id: "bo-thillai-nagar",
    type: "Branch Office",
    typeTa: "கிளை அலுவலகம்",
    name: "Thillai Nagar Branch",
    nameTa: "தில்லை நகர் கிளை",
    address: "No. D/6/2, 24th Street, Thillai Nagar, Tiruchirappalli",
    addressTa: "எண். D/6/2, 24-வது தெரு, தில்லை நகர், திருச்சி",
    pincode: "620 018",
    phones: ["0431-3156567", "97894 70386", "+91 94420 11272"],
    timings: "7:30 AM – 10:00 PM • No Dine-In • Takeaway & Delivery",
    timingsTa: "காலை 7:30 – இரவு 10:00 • பார்சல் மற்றும் டெலிவரி மட்டும்",
    serviceBadge: "Takeaway & Delivery",
    serviceBadgeTa: "பார்சல் & டெலிவரி",
    mapQuery: "https://maps.google.com/?q=24th+Street+Thillai+Nagar+Trichy+620018",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "crab-masala",
    name: "Signature Crab Masala",
    nameTa: "சிறப்பு நண்டு மசாலா",
    category: "Signature",
    categoryTa: "சிறப்பு உணவுகள்",
    directPrice: 130,
    description:
      "Fresh coastal crab slow-simmered in freshly ground black pepper, fennel, shallots, and homestyle spices.",
    descriptionTa:
      "மிளகு, சோம்பு, சின்ன வெங்காயம் மற்றும் வீட்டு மசாலாவுடன் மெதுவாக வேகவைக்கப்பட்ட சுவையான நண்டு மசாலா.",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    isSignature: true,
    isTodaySpecial: true,
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "prawns-thokku",
    name: "Signature Prawns Thokku",
    nameTa: "சிறப்பு இறால் தொக்கு",
    category: "Signature",
    categoryTa: "சிறப்பு உணவுகள்",
    directPrice: 130,
    description:
      "Juicy prawns tossed in rich onion-tomato masala infused with curry leaves and gingelly oil.",
    descriptionTa:
      "கறிவேப்பிலை மற்றும் நல்லெண்ணெய் மணத்துடன் தக்காளி-வெங்காய தொக்கில் வதக்கிய சுவையான இறால் தொக்கு.",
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
    nameTa: "மொறுமொறு இறால் 65",
    category: "Signature",
    categoryTa: "சிறப்பு உணவுகள்",
    directPrice: 140,
    description:
      "Golden-fried marinated prawns crackling with curry leaves, green chillies, and house spices.",
    descriptionTa:
      "மசாலாவில் ஊறவைத்து பொன்னிறமாக பொரிக்கப்பட்ட சுவையான இறால் 65.",
    image:
      "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=900&q=80",
    isSignature: true,
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "mutton-kulambu",
    name: "Traditional Mutton Kulambu",
    nameTa: "பாரம்பரிய மட்டன் குழம்பு",
    category: "Non-Veg Kulambu",
    categoryTa: "அசைவ குழம்பு",
    directPrice: 170,
    description:
      "Tender bone-in mutton cooked in authentic homestyle roasted coconut and coriander gravy.",
    descriptionTa:
      "வறுத்த தேங்காய் மற்றும் மல்லி மசாலாவில் வீட்டு சுவையில் சமைக்கப்பட்ட மட்டன் குழம்பு.",
    image:
      "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=900&q=80",
    isTodaySpecial: true,
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "chicken-kulambu",
    name: "Homestyle Chicken Kulambu",
    nameTa: "வீட்டு சிக்கன் குழம்பு",
    category: "Non-Veg Kulambu",
    categoryTa: "அசைவ குழம்பு",
    directPrice: 80,
    description: "Aromatic country-style chicken curry made with hand-ground spices.",
    descriptionTa: "கைகளில் அரைத்த மசாலாக்களுடன் மணமணக்கும் நாட்டு சுவை சிக்கன் குழம்பு.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "meen-kulambu",
    name: "Tangy Fish Kulambu",
    nameTa: "புளிப்பான மீன் குழம்பு",
    category: "Non-Veg Kulambu",
    categoryTa: "அசைவ குழம்பு",
    directPrice: 70,
    description: "Tamarind-rich fish curry tempered with fenugreek, garlic, and shallots.",
    descriptionTa: "வெந்தயம், பூண்டு மற்றும் சின்ன வெங்காயம் தாளித்த சுவையான மீன் குழம்பு.",
    image:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "chicken-kola-urundai",
    name: "Chicken Kola Urundai",
    nameTa: "சிக்கன் கோலா உருண்டை",
    category: "Dry & Fry",
    categoryTa: "வறுவல் வகைகள்",
    directPrice: 100,
    description: "Crisp outside and soft inside spiced minced chicken balls.",
    descriptionTa: "வெளியே மொறுமொறுப்பாகவும் உள்ளே மென்மையாகவும் இருக்கும் சிக்கன் கோலா உருண்டை.",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    isTodaySpecial: true,
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "meen-varuval",
    name: "Tawa Fish Fry",
    nameTa: "தவா மீன் வறுவல்",
    category: "Dry & Fry",
    categoryTa: "வறுவல் வகைகள்",
    directPrice: 50,
    description: "Marinated fish slice pan-seared with red chilli paste, turmeric, and lemon.",
    descriptionTa: "மிளகாய் மசாலா மற்றும் மஞ்சள் சேர்த்து தவாவில் வறுத்த சுவையான மீன் வறுவல்.",
    image:
      "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "mutton-chukka",
    name: "Pepper Mutton Chukka",
    nameTa: "மிளகு மட்டன் சுக்கா",
    category: "Gravy & Masala",
    categoryTa: "கிரேவி & மசாலா",
    directPrice: 190,
    description: "Slow-roasted dry mutton tossed with crushed black pepper and shallots.",
    descriptionTa: "இடித்த கருப்பு மிளகு மற்றும் சின்ன வெங்காயத்துடன் வறுத்த மட்டன் சுக்கா.",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "chettinad-chicken",
    name: "Chettinad Chicken Masala",
    nameTa: "செட்டிநாடு சிக்கன் மசாலா",
    category: "Gravy & Masala",
    categoryTa: "கிரேவி & மசாலா",
    directPrice: 120,
    description: "Rich spice blend roasted with whole spices and tender chicken.",
    descriptionTa: "செட்டிநாடு மசாலா சுவையில் தடித்த கிரேவியாக செய்யப்பட்ட சிக்கன் மசாலா.",
    image:
      "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Spicy",
    isVeg: false,
  },
  {
    id: "paruppu-urundai-kulambu",
    name: "Paruppu Urundai Kulambu",
    nameTa: "பருப்பு உருண்டை குழம்பு",
    category: "Veg Kulambu & Sides",
    categoryTa: "சைவ குழம்பு வகைகள்",
    directPrice: 60,
    description: "Steamed spiced lentil dumplings simmered in tangy tamarind-coconut gravy.",
    descriptionTa: "புளி மற்றும் தேங்காய் குழம்பில் வேகவைத்த சுவையான பருப்பு உருண்டை குழம்பு.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    isTodaySpecial: true,
    spiceLevel: "Medium",
    isVeg: true,
  },
  {
    id: "vatha-kulambu",
    name: "Traditional Vatha Kulambu",
    nameTa: "பாரம்பரிய வத்த குழம்பு",
    category: "Veg Kulambu & Sides",
    categoryTa: "சைவ குழம்பு வகைகள்",
    directPrice: 30,
    description: "Tangy vathal gravy tempered with pure gingelly oil.",
    descriptionTa: "நல்லெண்ணெய் தாளித்த புளிப்பு மற்றும் காரம் கலந்த பாரம்பரிய வத்த குழம்பு.",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Medium",
    isVeg: true,
  },
  {
    id: "sambar",
    name: "Homestyle Sambar",
    nameTa: "வீட்டு சாம்பார்",
    category: "Veg Kulambu & Sides",
    categoryTa: "சைவ குழம்பு வகைகள்",
    directPrice: 30,
    description: "Fresh vegetables and dal simmered with roasted sambar spices.",
    descriptionTa: "காய்கறிகள் மற்றும் பருப்பு சேர்த்து வீட்டு சுவையில் தயாரித்த சாம்பார்.",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "rasam",
    name: "Pepper Garlic Rasam",
    nameTa: "மிளகு பூண்டு ரசம்",
    category: "Veg Kulambu & Sides",
    categoryTa: "சைவ குழம்பு வகைகள்",
    directPrice: 30,
    description: "Aromatic tomato-tamarind broth infused with crushed pepper and garlic.",
    descriptionTa: "மிளகு, பூண்டு மற்றும் சீரக மணத்துடன் கூடிய சூடான ரசம்.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "veg-kurma",
    name: "Special Veg Kurma",
    nameTa: "சிறப்பு காய்கறி குருமா",
    category: "Veg Kulambu & Sides",
    categoryTa: "சைவ குழம்பு வகைகள்",
    directPrice: 60,
    description: "Mild coconut-based vegetable gravy ideal for tiffin and rice.",
    descriptionTa: "தேங்காய் மசாலாவில் சுவையாக தயாரிக்கப்பட்ட காய்கறி குருமா.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "kootu-poriyal",
    name: "Daily Kootu & Poriyal",
    nameTa: "தினசரி கூட்டு & பொரியல்",
    category: "Veg Kulambu & Sides",
    categoryTa: "சைவ குழம்பு வகைகள்",
    directPrice: 30,
    description: "Fresh seasonal vegetable stir-fry tempered with mustard and coconut.",
    descriptionTa: "அன்றைய நாளுக்கான புதிய காய்கறி கூட்டு மற்றும் பொரியல்.",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "non-veg-meals",
    name: "Non-Veg Meals",
    nameTa: "அசைவ சாப்பாடு",
    category: "Meals & Combos",
    categoryTa: "சாப்பாடு வகைகள்",
    directPrice: 150,
    description:
      "Steamed rice with Chicken Kulambu, Fish Kulambu, Rasam, Poriyal, and sides.",
    descriptionTa:
      "சிக்கன் குழம்பு, மீன் குழம்பு, ரசம், பொரியல் மற்றும் பக்க உணவுகளுடன் முழுமையான அசைவ சாப்பாடு.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Medium",
    isVeg: false,
  },
  {
    id: "veg-meals",
    name: "Veg Meals",
    nameTa: "சைவ சாப்பாடு",
    category: "Meals & Combos",
    categoryTa: "சாப்பாடு வகைகள்",
    directPrice: 100,
    description:
      "Wholesome meal with Rice, Sambar, Vatha Kulambu, Rasam, Kootu, and Poriyal.",
    descriptionTa:
      "சாதம், சாம்பார், வத்த குழம்பு, ரசம், கூட்டு மற்றும் பொரியலுடன் சுவையான சைவ சாப்பாடு.",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "protein-idly",
    name: "Protein Idly Set",
    nameTa: "புரத இட்லி செட்",
    category: "Tiffin & Rice",
    categoryTa: "டிபன் & சாதம்",
    directPrice: 55,
    description: "Soft steamed multi-lentil idlies served with hot sambar and chutney.",
    descriptionTa: "பருப்பு சத்து நிறைந்த மென்மையான இட்லி, சாம்பார் மற்றும் சட்னியுடன்.",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
  {
    id: "ghee-rice-kushka",
    name: "Ghee Rice / Kushka",
    nameTa: "நெய் சாதம் / குஸ்கா",
    category: "Tiffin & Rice",
    categoryTa: "டிபன் & சாதம்",
    directPrice: 65,
    description: "Aromatic rice cooked with ghee and whole spices.",
    descriptionTa: "நெய் மற்றும் மசாலா பொருட்களுடன் மணமணக்கும் நெய் சாதம் அல்லது குஸ்கா.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    spiceLevel: "Mild",
    isVeg: true,
  },
];

export const DISCOUNT_OFFERS: DiscountOffer[] = [
  {
    id: "whatsapp-400",
    badge: "WhatsApp Community Exclusive",
    badgeTa: "வாட்ஸ்அப் குழு சிறப்பு சலுகை",
    title: "5% OFF on Orders Above ₹400",
    titleTa: "₹400-க்கு மேல் ஆர்டர்களுக்கு 5% தள்ளுபடி",
    discountText: "5% OFF",
    discountTextTa: "5% தள்ளுபடி",
    description:
      "Available exclusively for J Curry House WhatsApp Community members on orders above ₹400.",
    descriptionTa:
      "வாட்ஸ்அப் குழு உறுப்பினர்களுக்கு ₹400-க்கு மேல் செய்யப்படும் ஆர்டர்களுக்கு 5% தள்ளுபடி வழங்கப்படும்.",
    terms: [
      "Only for members inside the J Curry House WhatsApp Community",
      "Applicable on order value above ₹400",
      "Valid across all Trichy branches",
    ],
    termsTa: [
      "வாட்ஸ்அப் குழுவில் உள்ள உறுப்பினர்களுக்கு மட்டுமே பொருந்தும்",
      "₹400-க்கு மேல் உள்ள ஆர்டர்களுக்கு மட்டுமே",
      "அனைத்து திருச்சி கிளைகளிலும் பொருந்தும்",
    ],
    ctaLabel: "Join WhatsApp Community",
    ctaLabelTa: "வாட்ஸ்அப் குழுவில் இணையுங்கள்",
    ctaHref: BRAND_INFO.whatsappCommunityLink,
    isWhatsAppOnly: true,
  },
  {
    id: "hourly-flash",
    badge: "Hourly Discounts",
    badgeTa: "மணி நேர சலுகைகள்",
    title: "Hourly Flash Discounts in WhatsApp Group",
    titleTa: "வாட்ஸ்அப் குழுவில் மணி நேர தள்ளுபடிகள்",
    discountText: "HOURLY DEALS",
    discountTextTa: "மணி நேர சலுகை",
    description:
      "Special limited-time hourly discounts are shared directly inside our WhatsApp Community.",
    descriptionTa:
      "குறிப்பிட்ட நேரத்திற்கான சிறப்பு தள்ளுபடிகள் எங்கள் வாட்ஸ்அப் குழுவில் அறிவிக்கப்படும்.",
    terms: [
      "Posted live in the WhatsApp Community",
      "Valid for limited hours only",
      "Subject to kitchen stock availability",
    ],
    termsTa: [
      "வாட்ஸ்அப் குழுவில் நேரடியாக அறிவிக்கப்படும்",
      "குறிப்பிட்ட நேரத்திற்கு மட்டுமே செல்லுபடியாகும்",
      "உணவு இருப்புக்கு ஏற்ப வழங்கப்படும்",
    ],
    ctaLabel: "Open WhatsApp Community",
    ctaLabelTa: "வாட்ஸ்அப் குழுவை திறக்கவும்",
    ctaHref: BRAND_INFO.whatsappCommunityLink,
    isWhatsAppOnly: true,
  },
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: "homestyle-veg-feast",
    name: "Traditional Veg Feast",
    nameTa: "பாரம்பரிய சைவ விருந்து",
    minGuests: 25,
    pricePerPlate: 180,
    tag: "Family & Housewarming",
    tagTa: "குடும்ப நிகழ்ச்சிகள்",
    highlights: [
      "Steamed Rice, Sambar & Vatha Kulambu",
      "Rasam, Kootu & Poriyal",
      "Appalam & Curd",
    ],
    highlightsTa: [
      "சாதம், சாம்பார் மற்றும் வத்த குழம்பு",
      "ரசம், கூட்டு மற்றும் பொரியல்",
      "அப்பளம் மற்றும் தயிர்",
    ],
  },
  {
    id: "trichy-nonveg-feast",
    name: "Non-Veg Kulambu Feast",
    nameTa: "அசைவ குழம்பு விருந்து",
    minGuests: 25,
    pricePerPlate: 290,
    tag: "Popular for Events",
    tagTa: "நிகழ்ச்சிகளுக்கு பிரபலம்",
    highlights: [
      "Chicken Kulambu & Mutton Kulambu",
      "Chicken Kola Urundai & Fish Fry",
      "Steamed Rice, Rasam & Poriyal",
    ],
    highlightsTa: [
      "சிக்கன் குழம்பு மற்றும் மட்டன் குழம்பு",
      "சிக்கன் கோலா உருண்டை மற்றும் மீன் வறுவல்",
      "சாதம், ரசம் மற்றும் பொரியல்",
    ],
  },
  {
    id: "coastal-seafood-royal",
    name: "Crab & Prawns Special Feast",
    nameTa: "நண்டு & இறால் சிறப்பு விருந்து",
    minGuests: 30,
    pricePerPlate: 390,
    tag: "Signature Seafood",
    tagTa: "சிறப்பு கடல் உணவு",
    highlights: [
      "Crab Masala & Prawns Thokku",
      "Mutton Chukka & Chettinad Chicken",
      "Rice, Fish Kulambu & Rasam",
    ],
    highlightsTa: [
      "நண்டு மசாலா மற்றும் இறால் தொக்கு",
      "மட்டன் சுக்கா மற்றும் செட்டிநாடு சிக்கன்",
      "சாதம், மீன் குழம்பு மற்றும் ரசம்",
    ],
  },
];

export const LUNCH_BOX_PLANS: LunchBoxPlan[] = [
  {
    id: "veg-executive-box",
    name: "Veg Lunch Box",
    nameTa: "சைவ மதிய உணவு பாக்ஸ்",
    price: 95,
    cutOffTime: "Pre-book before 10:30 AM",
    cutOffTimeTa: "காலை 10:30 மணிக்குள் முன்பதிவு செய்யவும்",
    deliveryWindow: "12:15 PM – 1:30 PM",
    deliveryWindowTa: "மதியம் 12:15 – 1:30",
    items: ["Rice + Sambar + Vatha Kulambu", "Rasam + Kootu + Poriyal", "Curd & Appalam"],
    itemsTa: ["சாதம் + சாம்பார் + வத்த குழம்பு", "ரசம் + கூட்டு + பொரியல்", "தயிர் மற்றும் அப்பளம்"],
    isVeg: true,
  },
  {
    id: "nonveg-curry-box",
    name: "Non-Veg Lunch Box",
    nameTa: "அசைவ மதிய உணவு பாக்ஸ்",
    price: 140,
    cutOffTime: "Pre-book before 10:30 AM",
    cutOffTimeTa: "காலை 10:30 மணிக்குள் முன்பதிவு செய்யவும்",
    deliveryWindow: "12:15 PM – 1:30 PM",
    deliveryWindowTa: "மதியம் 12:15 – 1:30",
    items: ["Rice + Chicken Kulambu", "Fish Kulambu + Rasam", "Poriyal"],
    itemsTa: ["சாதம் + சிக்கன் குழம்பு", "மீன் குழம்பு + ரசம்", "பொரியல்"],
    isVeg: false,
  },
  {
    id: "seafood-special-box",
    name: "Crab / Prawns Lunch Box",
    nameTa: "நண்டு / இறால் லஞ்ச் பாக்ஸ்",
    price: 195,
    cutOffTime: "Pre-book before 10:00 AM",
    cutOffTimeTa: "காலை 10:00 மணிக்குள் முன்பதிவு செய்யவும்",
    deliveryWindow: "12:30 PM – 1:45 PM",
    deliveryWindowTa: "மதியம் 12:30 – 1:45",
    items: [
      "Rice + Choice of Crab Masala or Prawns Thokku",
      "Fish Kulambu + Rasam",
      "Poriyal",
    ],
    itemsTa: [
      "சாதம் + நண்டு மசாலா அல்லது இறால் தொக்கு",
      "மீன் குழம்பு + ரசம்",
      "பொரியல்",
    ],
    isVeg: false,
  },
];

export const SEASONAL_FRUITS: SeasonalFruit[] = [
  {
    id: "malgova-mango",
    name: "Seasonal Mangoes",
    nameTa: "பருவகால மாம்பழம்",
    unit: "1 Kg Box",
    unitTa: "1 கிலோ பெட்டி",
    price: 180,
    availability: "Available Now",
    availabilityTa: "இப்போது கிடைக்கும்",
    origin: "Orchard Harvest",
    originTa: "பண்ணை விளைச்சல்",
    description: "Naturally ripened seasonal mangoes available in limited batches.",
    descriptionTa: "இயற்கையாக பழுத்த பருவகால மாம்பழங்கள் குறிப்பிட்ட அளவில் கிடைக்கும்.",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "panruti-jackfruit",
    name: "Sweet Jackfruit",
    nameTa: "சுவையான பலாப்பழம்",
    unit: "500g Pack",
    unitTa: "500 கிராம் பாக்கெட்",
    price: 90,
    availability: "Pre-Book Harvest",
    availabilityTa: "முன்பதிவு விளைச்சல்",
    origin: "Farm Harvest",
    originTa: "பண்ணை விளைச்சல்",
    description: "Freshly harvested sweet jackfruit bulbs sold occasionally.",
    descriptionTa: "பருவகாலத்தில் கிடைக்கும் இனிப்பான பலாப்பழ சுளைகள்.",
    image:
      "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "red-banana-nendran",
    name: "Red Banana",
    nameTa: "செவ்வாழைப்பழம்",
    unit: "1 Dozen",
    unitTa: "1 டஜன்",
    price: 110,
    availability: "Available Now",
    availabilityTa: "இப்போது கிடைக்கும்",
    origin: "Hill Harvest",
    originTa: "மலை விளைச்சல்",
    description: "Fresh hill-grown red bananas stocked occasionally.",
    descriptionTa: "மலை பகுதியில் விளைந்த சுவையான செவ்வாழைப்பழங்கள்.",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ice-apple-nungu",
    name: "Tender Palm Fruit",
    nameTa: "நுங்கு",
    unit: "12 Pieces",
    unitTa: "12 எண்ணிக்கை",
    price: 80,
    availability: "Coming Soon",
    availabilityTa: "விரைவில் வரும்",
    origin: "Local Groves",
    originTa: "உள்ளூர் தோட்டங்கள்",
    description: "Fresh tender palm fruit available during season.",
    descriptionTa: "பருவ காலத்தில் கிடைக்கும் இளநீர் நுங்கு.",
    image:
      "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=900&q=80",
  },
];