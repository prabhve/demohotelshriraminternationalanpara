/**
 * Central Dining, Platinum Cafe & Restaurant Menu Registry
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225.
 *
 * Future Editability:
 * Update DINING_OPERATING_HOURS or VERIFIED_HOTEL_MENU_ITEMS here to reflect across the homepage, /dining page, and enquiry flows.
 */

import {
  KNOWN_PROPERTY_SOURCES,
  PropertyFactRecord,
  RESEARCH_DATE,
} from './source-registry';

export const DINING_OPERATING_HOURS = {
  breakfast: '07:30 AM – 10:30 AM Daily',
  lunch: '12:30 PM – 03:30 PM',
  dinner: '07:00 PM – 10:30 PM',
  platinumCafe: '08:00 AM – 10:00 PM (Tea, Coffee & Quick Refreshments)',
  roomService: '07:30 AM – 10:30 PM (In-Room Dining for Resident Guests)',
} as const;

export const DINING_FACTS = {
  restaurantFacility: {
    fieldName: 'restaurantFacility',
    value: 'In-House Multicuisine Restaurant (North Indian, Tandoor & Chinese)',
    source: 'Google Hotels, Justdial & Restaurant Guru Anpara Listings',
    sourceUrl: KNOWN_PROPERTY_SOURCES.restaurantGuru.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Our in-house multicuisine restaurant serves freshly prepared North Indian curries, clay-oven tandoor breads and kebabs, and popular Indo-Chinese vegetarian and non-vegetarian dishes for resident guests, corporate teams, and local families.',
  } satisfies PropertyFactRecord<string>,

  platinumCafeSignage: {
    fieldName: 'platinumCafeSignage',
    value: 'Platinum Cafe (Ground-Floor Entrance Canopy at Auri More)',
    source: 'Exterior Facade & Canopy Photography at Auri More, NH-75',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleMaps.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Positioned at the ground-floor entrance canopy facing Auri More on NH-75, Platinum Cafe welcomes resident guests and highway travellers for freshly brewed tea, coffee, cold beverages, and quick evening snacks.',
  } satisfies PropertyFactRecord<string>,

  breakfastAvailability: {
    fieldName: 'breakfastAvailability',
    value: 'Fresh Morning Breakfast, À La Carte Meals & Corporate Group Dining',
    source: 'Google Hotels & Approved Hotel Management Dining Schedule',
    sourceUrl: KNOWN_PROPERTY_SOURCES.googleHotels.url,
    verificationStatus: 'VERIFIED_OWNER',
    lastResearchedDate: RESEARCH_DATE,
    canAppearPublicly: true,
    ownerConfirmationRequired: false,
    ownerRequirementNote:
      'Morning breakfast, lunch, dinner, in-room dining service, and customized buffet or fixed-menu meal plans for corporate project teams and banquet events are available daily.',
  } satisfies PropertyFactRecord<string>,
} as const;

export interface VerifiedMenuItem {
  id: string;
  category:
    | 'Morning Breakfast & Platinum Cafe'
    | 'North Indian & Tandoor Specialties'
    | 'Chinese, Rice & Group Dining';
  name: string;
  description: string;
  dietaryType: 'VEG' | 'NON_VEG' | 'CAFE';
  priceInr?: number | null;
}

export const VERIFIED_HOTEL_MENU_ITEMS: VerifiedMenuItem[] = [
  {
    id: 'masala-tea-coffee',
    category: 'Morning Breakfast & Platinum Cafe',
    name: 'Freshly Brewed Masala Chai & Hot Coffee',
    description:
      'Signature cardamom-ginger tea and hot filter/instant coffee served at Platinum Cafe and via morning room service.',
    dietaryType: 'CAFE',
    priceInr: null,
  },
  {
    id: 'stuffed-paratha-breakfast',
    category: 'Morning Breakfast & Platinum Cafe',
    name: 'Stuffed Tandoori / Tawa Paratha with Curd & Pickle',
    description:
      'Freshly griddled Aloo, Paneer, or Mix-Veg parathas served hot with fresh curd and pickle for early-morning corporate and transit travellers.',
    dietaryType: 'VEG',
    priceInr: null,
  },
  {
    id: 'poha-toast-omelette',
    category: 'Morning Breakfast & Platinum Cafe',
    name: 'Morning Poha, Butter Toast & Masala Omelette',
    description:
      'Light morning breakfast options prepared fresh to order before power-plant visits or highway departures.',
    dietaryType: 'NON_VEG',
    priceInr: null,
  },
  {
    id: 'paneer-tikka-masala',
    category: 'North Indian & Tandoor Specialties',
    name: 'Paneer Tikka & Kadai Paneer',
    description:
      'Char-grilled cottage cheese cubes from the clay tandoor and rich North Indian tomato-capsicum gravy.',
    dietaryType: 'VEG',
    priceInr: null,
  },
  {
    id: 'dal-tadka-makhani',
    category: 'North Indian & Tandoor Specialties',
    name: 'Yellow Dal Tadka & Slow-Simmered Dal Makhani',
    description:
      'Classic tempered yellow lentils with cumin and garlic alongside creamy black lentils.',
    dietaryType: 'VEG',
    priceInr: null,
  },
  {
    id: 'tandoori-chicken-curry',
    category: 'North Indian & Tandoor Specialties',
    name: 'Tandoori Chicken, Butter Chicken & Homestyle Chicken Curry',
    description:
      'Freshly roasted tandoori starters and traditional North Indian non-vegetarian main courses.',
    dietaryType: 'NON_VEG',
    priceInr: null,
  },
  {
    id: 'tandoori-breads',
    category: 'North Indian & Tandoor Specialties',
    name: 'Assorted Tandoori Roti, Butter Naan & Garlic Naan',
    description:
      'Freshly baked whole-wheat rotis,lachha parathas, and butter or garlic naans straight from our clay oven.',
    dietaryType: 'VEG',
    priceInr: null,
  },
  {
    id: 'indo-chinese-starters',
    category: 'Chinese, Rice & Group Dining',
    name: 'Chilli Paneer, Veg Manchurian & Crispy Chilli Chicken',
    description:
      'Popular Indo-Chinese wok-tossed starters and gravies paired with fried rice or Hakka noodles.',
    dietaryType: 'NON_VEG',
    priceInr: null,
  },
  {
    id: 'jeera-rice-biryani-thali',
    category: 'Chinese, Rice & Group Dining',
    name: 'Basmati Jeera Rice, Pulao, Biryani & Corporate Meal Thalis',
    description:
      'Fragrant basmati rice preparations and balanced vegetarian or non-vegetarian group meal combos.',
    dietaryType: 'VEG',
    priceInr: null,
  },
];
