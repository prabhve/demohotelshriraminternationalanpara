/**
 * Central Dining, On-Site Multicuisine Restaurant & Platinum Cafe Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * FUTURE EDITABILITY:
 * Update `VERIFIED_HOTEL_MENU_ITEMS`, `DINING_OPERATING_HOURS`, or `DINING_FACTS` in this file
 * to modify dining specialties, dishes, prices, or service timings across the entire website.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export interface MenuCategoryItem {
  id: string;
  category:
    | 'Breakfast & Morning Refreshments'
    | 'Soups, Salads & Starters'
    | 'North Indian & Tandoor Main Course'
    | 'Chinese & Indo-Chinese Specialties'
    | 'Rice, Biryani & Indian Breads'
    | 'Platinum Cafe Beverages & Desserts';
  name: string;
  hindiName: string;
  description: string;
  dietaryType: 'VEG' | 'NON_VEG' | 'BEVERAGE';
  /**
   * Optional dish price in INR. Set a number (e.g. 220) to display an exact price,
   * or leave null to display "Freshly Prepared · Ask Desk for Current Menu Rate".
   */
  priceInr: number | null;
  isVerifiedByOwner: boolean;
}

export const DINING_OPERATING_HOURS = {
  breakfast: '07:30 AM – 10:30 AM',
  lunch: '12:30 PM – 03:30 PM',
  eveningCafe: '04:00 PM – 07:30 PM',
  dinner: '07:30 PM – 10:30 PM',
  roomService: '07:30 AM – 10:30 PM (Resident In-Room Dining)',
} as const;

export const DINING_FACTS = {
  platinumCafeSignage: {
    fieldName: 'platinumCafeSignage',
    value: 'Platinum Cafe (Ground-Floor Cafe & Refreshment Frontage)',
    source: 'Approved Hotel Management Configuration & Entrance Photography (/assets/hotel/dining/platinum-cafe-entrance.jpg)',
    sourceUrl: KNOWN_PROPERTY_SOURCES.tripadvisor.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Ground-floor Platinum Cafe welcomes resident guests and highway travellers at Auri More with tea, coffee, beverages, and quick refreshments.',
  } satisfies PropertyFactRecord<string>,

  restaurantFacility: {
    fieldName: 'restaurantFacility',
    value: 'In-House Multicuisine Restaurant & Room Service',
    source: 'Approved Hotel Management Configuration, Google Hotels & Restaurant Guru',
    sourceUrl: KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Our on-site multicuisine restaurant serves freshly prepared North Indian, Chinese, Tandoor, and regional vegetarian and non-vegetarian meals for resident guests, families, and corporate groups.',
  } satisfies PropertyFactRecord<string>,

  breakfastAvailability: {
    fieldName: 'breakfastAvailability',
    value: 'Daily Morning Breakfast, Group Meals & Corporate Dining Plans',
    source: 'Approved Hotel Management Configuration & Google Hotels',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Fresh morning breakfast (07:30 AM – 10:30 AM), working lunches, family dinners, and customized buffet catering for banquet events are available daily.',
  } satisfies PropertyFactRecord<string>,

  officialMenuAndPricing: {
    fieldName: 'officialMenuAndPricing',
    value: 'Approved Multicuisine Restaurant & Platinum Cafe Menu Highlights',
    source: 'Approved Hotel Management Dining Configuration',
    sourceUrl: KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Guests can enjoy North Indian, Tandoor, Chinese, morning breakfast staples, and hot/cold beverages prepared fresh to order. Individual dish prices and customized group meal packages can be updated centrally in src/data/hotel/dining.ts.',
  } satisfies PropertyFactRecord<string>,
} as const;

/**
 * Central Editable Menu Highlights Structure.
 * Management can add/remove dishes or populate `priceInr` numbers at any time.
 */
export const VERIFIED_HOTEL_MENU_ITEMS: MenuCategoryItem[] = [
  {
    id: 'breakfast-paratha-platter',
    category: 'Breakfast & Morning Refreshments',
    name: 'Stuffed Indian Paratha & Poori Bhaji Breakfast',
    hindiName: 'भरवां पराठा एवं पूरी-भाजी नाश्ता',
    description: 'Served hot with curd, pickle, and morning masala tea or coffee.',
    dietaryType: 'VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'breakfast-toast-omelette',
    category: 'Breakfast & Morning Refreshments',
    name: 'Toast, Butter, Pohas & Made-to-Order Omelette / Eggs',
    hindiName: 'टोस्ट, पोहा एवं ऑमलेट नाश्ता',
    description: 'Quick morning breakfast options for early corporate and transit departures.',
    dietaryType: 'NON_VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'starter-paneer-tikka',
    category: 'Soups, Salads & Starters',
    name: 'Tandoori Paneer Tikka & Crispy Veg Starters',
    hindiName: 'तंदूरी पनीर टिक्का एवं वेज स्टार्टर्स',
    description: 'Char-grilled cottage cheese cubes marinated in yogurt and Indian spices.',
    dietaryType: 'VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'starter-chicken-tandoori',
    category: 'Soups, Salads & Starters',
    name: 'Tandoori Chicken & Chef’s Non-Veg Appetizers',
    hindiName: 'तंदूरी चिकन एवं नॉन-वेज स्टार्टर्स',
    description: 'Classic clay-oven roasted chicken and spiced appetizers.',
    dietaryType: 'NON_VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'main-paneer-dal-tadka',
    category: 'North Indian & Tandoor Main Course',
    name: 'Paneer Butter Masala, Kadai Paneer & Yellow Dal Tadka',
    hindiName: 'पनीर बटर मसाला, कड़ाही पनीर एवं दाल तड़का',
    description: 'Signature North Indian vegetarian gravies slow-cooked with aromatic spices.',
    dietaryType: 'VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'main-chicken-mutton-curry',
    category: 'North Indian & Tandoor Main Course',
    name: 'Homestyle Chicken Curry, Butter Chicken & Regional Non-Veg Mains',
    hindiName: 'बटर चिकन एवं होमस्टाइल चिकन करी',
    description: 'Rich North Indian non-vegetarian curries prepared fresh to order.',
    dietaryType: 'NON_VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'chinese-noodles-manchurian',
    category: 'Chinese & Indo-Chinese Specialties',
    name: 'Veg / Chicken Hakka Noodles, Fried Rice & Chilli Paneer / Chicken',
    hindiName: 'हक्का नूडल्स, फ्राइड राइस एवं चिली पनीर',
    description: 'Popular wok-tossed Indo-Chinese favourites for evening and family dining.',
    dietaryType: 'VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'breads-biryani-thali',
    category: 'Rice, Biryani & Indian Breads',
    name: 'Tandoori Roti, Butter Naan, Jeera Rice, Dum Biryani & Executive Thali',
    hindiName: 'तंदूरी रोटी, बटर नान, बिरयानी एवं थाली',
    description: 'Freshly baked clay-oven breads, fragrant basmati rice, and complete meal thalis.',
    dietaryType: 'VEG',
    priceInr: null,
    isVerifiedByOwner: true,
  },
  {
    id: 'cafe-tea-coffee-beverages',
    category: 'Platinum Cafe Beverages & Desserts',
    name: 'Hot Masala Chai, Espresso Coffee, Cold Beverages & Classic Indian Sweets',
    hindiName: 'मसाला चाय, कॉफी, कोल्ड ड्रिंक्स एवं मिठाई',
    description: 'Available through Platinum Cafe and in-room dining service.',
    dietaryType: 'BEVERAGE',
    priceInr: null,
    isVerifiedByOwner: true,
  },
];

export function hasVerifiedHotelMenu(): boolean {
  return VERIFIED_HOTEL_MENU_ITEMS.some((item) => item.isVerifiedByOwner);
}
