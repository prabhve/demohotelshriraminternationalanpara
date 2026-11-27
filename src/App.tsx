import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Mail,
  Maximize2,
  X,
  CheckCircle2,
  Utensils,
  Car,
  ThermometerSun,
  Building2,
  Globe,
  Menu,
  ArrowRight,
  ExternalLink,
  Calendar,
  Users,
  BedDouble,
  Eye,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Navigation,
  Wifi,
  Shirt,
  Clock,
  Star,
  Wine,
  Sparkles,
  Zap,
  ConciergeBell,
} from 'lucide-react';
import {
  HOTEL_CONFIG,
  RoomPreferenceOption,
  GalleryPhotoItem,
  buildWhatsAppClickToChatUrl,
} from './config/hotelConfig.ts';
import {
  WhatsAppBookingSection,
  PrefilledBookingDraft,
} from './components/WhatsAppBookingSection.tsx';
import { GuestExperiencesSection } from './components/GuestExperiencesSection.tsx';
import { LocationMapSection } from './components/LocationMapSection.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';

type NavSectionId =
  | 'home'
  | 'about'
  | 'rooms'
  | 'dining'
  | 'facilities'
  | 'gallery'
  | 'location'
  | 'contact';

export default function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<NavSectionId>('home');
  const [selectedRoomPref, setSelectedRoomPref] = useState<string>(
    HOTEL_CONFIG.roomPreferences[0].id
  );
  const [prefilledDraft, setPrefilledDraft] =
    useState<PrefilledBookingDraft | null>(null);

  // Hero Quick-Enquiry Bar State
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  const [heroCheckIn, setHeroCheckIn] = useState<string>(todayStr);
  const [heroCheckOut, setHeroCheckOut] = useState<string>(tomorrowStr);
  const [heroRoomId, setHeroRoomId] = useState<string>(
    HOTEL_CONFIG.roomPreferences[0].id
  );
  const [heroAdults, setHeroAdults] = useState<number>(2);

  // Room Category Filter & Room Details Modal
  const [roomCategoryFilter, setRoomCategoryFilter] = useState<string>('All');
  const [activeRoomModal, setActiveRoomModal] =
    useState<RoomPreferenceOption | null>(null);

  // Gallery Category Filter & Lightbox Index
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  // Track active navigation link on scroll
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'home',
      'about',
      'rooms',
      'dining',
      'facilities',
      'gallery',
      'location',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveNav(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredGallery: GalleryPhotoItem[] =
    galleryCategory === 'All'
      ? HOTEL_CONFIG.galleryPhotos
      : HOTEL_CONFIG.galleryPhotos.filter(
          (item) => item.category === galleryCategory
        );

  // Keyboard navigation for Gallery Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const directWhatsAppUrl = buildWhatsAppClickToChatUrl(
    'Hello Hotel Shri Ram International Team (Auri More, Anpara),\n\nI would like to enquire about room availability and current tariff details for an upcoming stay.\n\nThank you.'
  );

  const handleSelectRoomForEnquiry = (prefId: string, purpose?: string) => {
    setSelectedRoomPref(prefId);
    setPrefilledDraft({
      checkIn: heroCheckIn,
      checkOut: heroCheckOut,
      adults: heroAdults,
      roomPreference: prefId,
      stayPurpose: purpose || HOTEL_CONFIG.stayPurposes[0].id,
      timestamp: Date.now(),
    });
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroQuickEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedRoomPref(heroRoomId);
    setPrefilledDraft({
      checkIn: heroCheckIn,
      checkOut: heroCheckOut,
      adults: heroAdults,
      roomPreference: heroRoomId,
      timestamp: Date.now(),
    });
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems: { id: NavSectionId; label: string; hiLabel: string }[] = [
    { id: 'home', label: 'Home', hiLabel: 'मुखपृष्ठ' },
    { id: 'about', label: 'About', hiLabel: 'परिचय' },
    { id: 'rooms', label: 'Rooms', hiLabel: 'कमरे' },
    { id: 'dining', label: 'Dining', hiLabel: 'डाइनिंग' },
    { id: 'facilities', label: 'Facilities', hiLabel: 'सुविधाएं' },
    { id: 'gallery', label: 'Gallery', hiLabel: 'गैलरी' },
    { id: 'location', label: 'Location', hiLabel: 'स्थान' },
    { id: 'contact', label: 'Contact', hiLabel: 'संपर्क' },
  ];

  const roomCategories = [
    'All',
    'Guest Rooms',
    'Business & Corporate',
    'Family & Group',
  ];

  const filteredRooms =
    roomCategoryFilter === 'All'
      ? HOTEL_CONFIG.roomPreferences
      : HOTEL_CONFIG.roomPreferences.filter(
          (room) => room.categoryTag === roomCategoryFilter
        );

  const galleryCategories = [
    'All',
    'Exterior',
    'Guest Rooms',
    'Dining',
    'Facilities',
  ];

  const getFacilityIcon = (id: string) => {
    switch (id) {
      case 'ac-rooms':
        return <ThermometerSun className="w-5 h-5 text-[#1B3B2B]" />;
      case 'dining':
        return <Utensils className="w-5 h-5 text-[#1B3B2B]" />;
      case 'bar-lounge':
        return <Wine className="w-5 h-5 text-[#1B3B2B]" />;
      case 'banquet':
        return <Sparkles className="w-5 h-5 text-[#1B3B2B]" />;
      case 'parking':
        return <Car className="w-5 h-5 text-[#1B3B2B]" />;
      case 'wifi':
        return <Wifi className="w-5 h-5 text-[#1B3B2B]" />;
      case 'laundry':
        return <Shirt className="w-5 h-5 text-[#1B3B2B]" />;
      case 'elevator-backup':
        return <Zap className="w-5 h-5 text-[#1B3B2B]" />;
      default:
        return <ConciergeBell className="w-5 h-5 text-[#1B3B2B]" />;
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  return (
    <ErrorBoundary>
      <div
        className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C2420] pb-16 md:pb-0"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* PART 2: SOPHISTICATED STICKY NAVIGATION HEADER */}
        <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8] shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
            {/* Left: Tasteful Wordmark & Hotel Name */}
            <a
              href="#home"
              onClick={() => setActiveNav('home')}
              className="flex items-center gap-3 shrink-0 group"
            >
              <img
                src="/assets/hotel/branding/sri-monogram.svg"
                alt="Hotel Shri Ram International Monogram"
                width={38}
                height={38}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#C5A059]/40 shrink-0"
              />
              <span
                className="text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight text-[#1C2420] group-hover:text-[#1B3B2B] transition-colors whitespace-nowrap"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {lang === 'hi' ? HOTEL_CONFIG.hindiName : HOTEL_CONFIG.name}
              </span>
            </a>

            {/* Center Navigation: Home, About, Rooms, Dining, Facilities, Gallery, Location, Contact */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#4A5550]"
            >
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveNav(item.id)}
                    className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#1B3B2B] font-semibold'
                        : 'hover:text-[#1C2420]'
                    }`}
                  >
                    {lang === 'hi' ? item.hiLabel : item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Language Switcher + Book Your Stay CTA + Mobile Hamburger */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#4A5550] hover:text-[#1C2420] bg-white border border-[#E5E0D8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 text-[#1B3B2B]" />
                <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
              </button>

              <a
                href="#booking"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-2xs"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>
                  {lang === 'hi' ? 'अपना ठहराव बुक करें' : 'Book Your Stay'}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={
                  mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2.5 text-[#1C2420] hover:bg-[#EAE4DC] rounded-lg transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white border-b border-[#E5E0D8] px-4 pt-3 pb-5 shadow-lg">
              <nav
                aria-label="Mobile Navigation"
                className="grid grid-cols-2 gap-1.5 text-sm font-medium text-[#1C2420]"
              >
                {navItems.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-3 py-2.5 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-[#1B3B2B]/10 text-[#1B3B2B] font-semibold'
                          : 'hover:bg-[#FAF8F5]'
                      }`}
                    >
                      {lang === 'hi' ? item.hiLabel : item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 pt-3 border-t border-[#E5E0D8] flex items-center gap-2.5">
                <a
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-3 px-4 bg-[#1B3B2B] text-[#FAF8F5] text-center text-xs font-semibold rounded-lg shadow-2xs"
                >
                  {lang === 'hi' ? 'अपना ठहराव बुक करें' : 'Book Your Stay'}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLang(lang === 'en' ? 'hi' : 'en');
                    setMobileMenuOpen(false);
                  }}
                  className="py-3 px-3.5 bg-[#FAF8F5] border border-[#D5CFC4] text-xs font-medium rounded-lg text-[#1C2420]"
                >
                  {lang === 'en' ? 'हिन्दी' : 'English'}
                </button>
              </div>
            </div>
          )}
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-1">
          {/* PART 3: IMAGE-FIRST HOSPITALITY HERO SECTION */}
          <section
            id="home"
            className="relative bg-[#152D21] text-[#FAF8F5] border-b border-[#C5A059]/30 overflow-hidden"
          >
            {/* Subtle Background Ambience from Authentic Exterior Photo */}
            <div className="absolute inset-0 z-0">
              <img
                src="/assets/hotel/exterior/hotel-facade-banner.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-center opacity-20 scale-105 blur-[2px]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#12261C] via-[#152D21]/95 to-[#152D21]/85" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Hospitality Welcome & Primary Actions */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#E6C98F]">
                    <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <span>
                      {lang === 'hi'
                        ? 'औड़ी मोड़, पुलिस स्टेशन के पास, अनपरा, सोनभद्र (उ.प्र.)'
                        : 'Auri More, Near Police Station, Anpara, Sonbhadra'}
                    </span>
                  </div>

                  <h1
                    className="font-semibold tracking-tight text-[#FAF8F5] leading-[1.12]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {lang === 'hi'
                      ? HOTEL_CONFIG.hindiTagline
                      : HOTEL_CONFIG.tagline}
                  </h1>

                  <p className="text-base sm:text-lg text-[#E2DDD5] max-w-2xl leading-relaxed">
                    {lang === 'hi'
                      ? HOTEL_CONFIG.hindiSubTagline
                      : HOTEL_CONFIG.subTagline}
                  </p>

                  {/* Three Primary Hero CTAs */}
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C5A059] hover:bg-[#B58F47] text-[#14241B] text-sm font-semibold rounded-lg transition-colors shadow-sm whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>
                        {lang === 'hi'
                          ? 'अपना ठहराव बुक करें'
                          : 'Book Your Stay'}
                      </span>
                    </a>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1B3B2B] hover:bg-[#11231A] text-[#FAF8F5] border border-[#C5A059]/60 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                      <span>
                        {lang === 'hi'
                          ? 'व्हाट्सएप पूछताछ'
                          : 'WhatsApp Enquiry'}
                      </span>
                    </a>

                    <a
                      href="#about"
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-[#FAF8F5] border border-white/20 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>
                        {lang === 'hi' ? 'होटल देखें' : 'Explore Hotel'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Clean Hospitality Trust Strip */}
                  <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-[#D5CFC4]">
                    <span>40 Furnished AC Rooms</span>
                    <span aria-hidden="true">·</span>
                    <span>In-House Restaurant & Banquet Hall</span>
                    <span aria-hidden="true">·</span>
                    <span>1 km from Anpara Railway Station</span>
                  </div>
                </div>

                {/* Right Column: Authentic Photograph of Hotel Shri Ram International & Platinum Cafe */}
                <div className="lg:col-span-5">
                  <div className="bg-[#11231A] border border-[#C5A059]/40 rounded-2xl overflow-hidden shadow-xl">
                    <div className="relative aspect-4/3 bg-[#0E1D15] overflow-hidden">
                      <img
                        src="/assets/hotel/exterior/hotel-facade-banner.jpg"
                        alt="Hotel Shri Ram International building exterior and Platinum Cafe entrance at Auri More, Anpara"
                        width={1536}
                        height={1480}
                        fetchPriority="high"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div>
                          <p className="text-xs font-medium text-[#E6C98F]">
                            Auri More, NH-75 · Anpara, Sonbhadra
                          </p>
                          <p className="text-sm font-semibold">
                            Hotel Shri Ram International & Platinum Cafe Entrance
                          </p>
                        </div>
                        <a
                          href="#gallery"
                          className="px-3 py-1.5 bg-black/60 hover:bg-black/80 text-xs font-medium text-[#FAF8F5] rounded-lg border border-white/20 whitespace-nowrap shrink-0 transition-colors"
                        >
                          {lang === 'hi' ? 'गैलरी देखें' : 'View Photos'}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* QUICK STAY AVAILABILITY ENQUIRY BAR */}
              <div className="mt-10 lg:mt-12 pt-8 border-t border-white/15">
                <form
                  onSubmit={handleHeroQuickEnquirySubmit}
                  className="bg-[#11231A]/95 border border-[#C5A059]/40 rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end shadow-lg"
                >
                  <div>
                    <label
                      htmlFor="hero-checkin"
                      className="block text-xs font-medium text-[#E6C98F] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {lang === 'hi' ? 'चेक-इन तिथि' : 'Check-In Date'}
                      </span>
                    </label>
                    <input
                      id="hero-checkin"
                      type="date"
                      min={todayStr}
                      value={heroCheckIn}
                      onChange={(e) => setHeroCheckIn(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059] tabular-nums"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-checkout"
                      className="block text-xs font-medium text-[#E6C98F] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {lang === 'hi' ? 'चेक-आउट तिथि' : 'Check-Out Date'}
                      </span>
                    </label>
                    <input
                      id="hero-checkout"
                      type="date"
                      min={heroCheckIn || todayStr}
                      value={heroCheckOut}
                      onChange={(e) => setHeroCheckOut(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059] tabular-nums"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-room"
                      className="block text-xs font-medium text-[#E6C98F] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5" />
                        {lang === 'hi' ? 'कमरे की प्राथमिकता' : 'Room Preference'}
                      </span>
                    </label>
                    <select
                      id="hero-room"
                      value={heroRoomId}
                      onChange={(e) => setHeroRoomId(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059]"
                    >
                      {HOTEL_CONFIG.roomPreferences.map((rp) => (
                        <option key={rp.id} value={rp.id}>
                          {lang === 'hi' ? rp.hindiLabel : rp.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-guests"
                      className="block text-xs font-medium text-[#E6C98F] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        {lang === 'hi' ? 'अतिथि (वयस्क)' : 'Guests (Adults)'}
                      </span>
                    </label>
                    <select
                      id="hero-guests"
                      value={heroAdults}
                      onChange={(e) =>
                        setHeroAdults(parseInt(e.target.value, 10) || 2)
                      }
                      className="w-full px-3 py-2.5 bg-[#172E23] border border-white/15 rounded-lg text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A059]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Adult' : 'Adults'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 bg-[#C5A059] hover:bg-[#B58F47] text-[#14241B] font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer h-[42px] whitespace-nowrap"
                    >
                      <span>
                        {lang === 'hi'
                          ? 'उपलब्धता जांचें'
                          : 'Check Availability'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>

          {/* 4-COLUMN HOSPITALITY HIGHLIGHTS BAR */}
          <section className="bg-white border-b border-[#E5E0D8]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
                <div className="pt-3 sm:pt-0 sm:px-4 first:pl-0">
                  <p className="text-xs text-[#4A5550]">Prime Anpara Location</p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    Auri More, Near Police Station
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5">
                    NH-75, Anpara, Sonbhadra – 231225
                  </p>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-4">
                  <p className="text-xs text-[#4A5550]">
                    Check-In & Check-Out Schedule
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5 tabular-nums">
                    Check-in: {HOTEL_CONFIG.timings.checkIn} · Check-out:{' '}
                    {HOTEL_CONFIG.timings.checkOut}
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5">
                    Flexible arrival support via front desk
                  </p>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-4">
                  <p className="text-xs text-[#4A5550]">
                    Accommodation & Venues
                  </p>
                  <p className="text-sm font-semibold text-[#1C2420] mt-0.5">
                    40 Guest Rooms Across 3 Floors
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5">
                    Restaurant, Hills Bar & Banquet Hall
                  </p>
                </div>

                <div className="pt-3 sm:pt-0 sm:px-4">
                  <p className="text-xs text-[#4A5550]">
                    Direct Reservations Desk
                  </p>
                  <p className="text-sm font-semibold text-[#1B3B2B] mt-0.5 tabular-nums">
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="hover:underline"
                    >
                      {HOTEL_CONFIG.contact.mobileDisplay}
                    </a>
                  </p>
                  <p className="text-xs text-[#4A5550] mt-0.5 tabular-nums">
                    Landline: {HOTEL_CONFIG.contact.landlineDisplay}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION A: ABOUT THE HOTEL */}
          <section
            id="about"
            className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Editorial Introduction & Hospitality Story */}
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase">
                    {lang === 'hi'
                      ? 'होटल का परिचय'
                      : 'About Hotel Shri Ram International'}
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? 'औड़ी मोड़, अनपरा में विश्वसनीय ठहराव, डाइनिंग और आतिथ्य'
                      : 'Welcoming Hospitality at Auri More, Near Anpara Police Station'}
                  </h2>

                  <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                    {lang === 'hi'
                      ? 'होटल श्री राम इंटरनेशनल उत्तर प्रदेश के सोनभद्र जिले के अनपरा (231225) में औड़ी मोड़, पुलिस स्टेशन के पास, राष्ट्रीय राजमार्ग-75 पर स्थित एक स्थापित तीन मंजिला होटल है। अनपरा रेलवे स्टेशन से मात्र 1 किलोमीटर और अनपरा बस स्टैंड से 2 किलोमीटर की दूरी पर स्थित हमारा होटल यात्रियों को सुगम कनेक्टिविटी प्रदान करता है।'
                      : 'Located at Auri More, right near Anpara Police Station on National Highway 75, Hotel Shri Ram International is an established three-storey hospitality landmark in Anpara, Sonbhadra, Uttar Pradesh (231225). Situated just 1.0 kilometer from Anpara Railway Station and 2.0 kilometers from Anpara Bus Stand, the hotel offers effortless road and rail accessibility.'}
                  </p>

                  <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                    {lang === 'hi'
                      ? '40 सुसज्जित वातानुकूलित कमरों, इन-हाउस मल्टी-कुज़ीन रेस्तरां, ग्राउंड-फ्लोर प्लैटिनम कैफे प्रवेश, हिल्स बार एवं लाउंज और विशाल इनडोर बैंक्वेट हॉल के साथ हम अनपरा थर्मल पावर स्टेशन, रेनुसागर और एनसीएल परियोजनाओं के आगंतुकों तथा परिवारों का हार्दिक स्वागत करते हैं।'
                      : 'With 40 well-furnished guest rooms, an in-house multicuisine restaurant, ground-floor Platinum Cafe frontage, the Hills Bar & Lounge, and a spacious indoor banquet hall, we serve corporate travellers visiting Anpara Thermal Power Station, Hindalco Renusagar, and NCL coal projects as well as families travelling across the Sonbhadra region.'}
                  </p>

                  {/* Key Hospitality Highlights */}
                  <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl">
                      <p className="text-sm font-semibold text-[#1C2420]">
                        {lang === 'hi'
                          ? '40 सुसज्जित अतिथि कमरे'
                          : '40 Well-Furnished Guest Rooms'}
                      </p>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        {lang === 'hi'
                          ? 'एयर कंडीशनिंग, रूम हीटर, अलमारी, टेलीविज़न, लिफ्ट और पावर बैकअप के साथ तीन मंजिलों में आरामदायक आवास।'
                          : 'Equipped with air conditioning, seasonal heating, wardrobes, television, elevator access, and power backup across three floors.'}
                      </p>
                    </div>

                    <div className="p-4 bg-white border border-[#E5E0D8] rounded-xl">
                      <p className="text-sm font-semibold text-[#1C2420]">
                        {lang === 'hi'
                          ? 'प्रमुख औद्योगिक एवं रेल कनेक्टिविटी'
                          : 'Convenient Transit & Industrial Access'}
                      </p>
                      <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                        {lang === 'hi'
                          ? 'अनपरा रेलवे स्टेशन से 1 किमी, अनपरा मार्केट से 3 किमी और प्रमुख पावर प्रोजेक्ट्स के निकट।'
                          : 'Just 1 km from Anpara Railway Station and minutes from Anpara Thermal Power Station and Renusagar.'}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href="#rooms"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors"
                    >
                      <span>
                        {lang === 'hi'
                          ? 'कमरे और आवास देखें'
                          : 'Explore Rooms & Stays'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="inline-flex items-center gap-2 px-4 py-3 bg-white hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1B3B2B]" />
                      <span>Call Reception: {HOTEL_CONFIG.contact.mobileDisplay}</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Authentic Building Exterior Photograph & Property Overview Card */}
                <div className="lg:col-span-5">
                  <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-xs">
                    <div className="relative h-80 sm:h-96 bg-[#14291E] overflow-hidden">
                      <img
                        src="/assets/hotel/exterior/hotel-exterior-main.jpg"
                        alt="Full three-storey exterior view of Hotel Shri Ram International at Auri More, Anpara"
                        width={1536}
                        height={2560}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-[#F3EFEA] pb-3">
                        <div>
                          <h3 className="text-base font-semibold text-[#1C2420]">
                            {HOTEL_CONFIG.name}
                          </h3>
                          <p className="text-xs text-[#4A5550]">
                            Auri More, Near Police Station, Anpara – 231225
                          </p>
                        </div>
                        <a
                          href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B2B] hover:underline shrink-0"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>Directions</span>
                        </a>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-[#4A5550] block">
                            Check-in / Check-out
                          </span>
                          <span className="font-semibold text-[#1C2420] tabular-nums">
                            {HOTEL_CONFIG.timings.checkIn} /{' '}
                            {HOTEL_CONFIG.timings.checkOut}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#4A5550] block">
                            Reception Contact
                          </span>
                          <span className="font-semibold text-[#1B3B2B] tabular-nums">
                            {HOTEL_CONFIG.contact.mobileDisplay}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION B: ROOMS AND ACCOMMODATION */}
          <section
            id="rooms"
            className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                    {lang === 'hi'
                      ? 'कमरे एवं आवास'
                      : 'Rooms & Accommodation'}
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? 'आरामदायक और सुसज्जित वातानुकूलित कमरे'
                      : 'Comfortable Stays Tailored to Your Visit'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
                    {lang === 'hi'
                      ? 'होटल श्री राम इंटरनेशनल में तीन मंजिलों में 40 सुसज्जित अतिथि कमरे उपलब्ध हैं। अपनी यात्रा की तिथियों के अनुसार उपलब्धता और वर्तमान किराया जानने के लिए नीचे दिए गए विकल्पों में से चुनें।'
                      : 'Our three-storey property features 40 well-furnished guest rooms equipped with air conditioning, seasonal heating, attached bathrooms with hot and cold water, wardrobes, and room service. Select your stay preference below to enquire for live availability and current tariffs directly from our front desk.'}
                  </p>
                </div>

                {/* Category Filter Tabs */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {roomCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setRoomCategoryFilter(cat)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        roomCategoryFilter === cat
                          ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                          : 'bg-[#FAF8F5] text-[#4A5550] border-[#D5CFC4] hover:text-[#1C2420]'
                      }`}
                    >
                      {cat === 'All' ? 'All Stay Options' : cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                {filteredRooms.map((room) => (
                  <div
                    key={room.id}
                    className="bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition-colors rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="relative h-56 bg-[#13281E] overflow-hidden">
                        <img
                          src={room.imageSrc}
                          alt={room.imageAlt}
                          width={960}
                          height={660}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                          <span className="font-medium text-[#E6C98F]">
                            {room.categoryTag}
                          </span>
                          <span>{room.occupancy}</span>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3
                          className="text-2xl font-semibold text-[#1C2420]"
                          style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                          }}
                        >
                          {lang === 'hi' ? room.hindiLabel : room.label}
                        </h3>
                        <p className="text-xs font-medium text-[#1B3B2B] mt-1">
                          {lang === 'hi' ? room.hindiSubtitle : room.subtitle}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4A5550] mt-3 pb-4 border-b border-[#E5E0D8]">
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="w-3.5 h-3.5 text-[#1B3B2B]" />
                            {room.bedding}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ThermometerSun className="w-3.5 h-3.5 text-[#1B3B2B]" />
                            {room.climateControl}
                          </span>
                        </div>

                        <p className="text-sm text-[#4A5550] mt-4 leading-relaxed">
                          {lang === 'hi'
                            ? room.hindiDescription
                            : room.description}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {room.inclusions.map((inc, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs text-[#1C2420]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3B2B] shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-white border-t border-[#E5E0D8] grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveRoomModal(room)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#1B3B2B]" />
                        <span>
                          {lang === 'hi' ? 'विवरण देखें' : 'Room Details'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectRoomForEnquiry(room.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>
                          {lang === 'hi' ? 'उपलब्धता पूछें' : 'Enquire Now'}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION C: RESTAURANT, PLATINUM CAFE & HILLS BAR DINING */}
          <section
            id="dining"
            className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                  {lang === 'hi'
                    ? 'रेस्तरां, प्लैटिनम कैफे एवं लाउंज'
                    : 'Restaurant, Platinum Cafe & Lounge'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'मल्टी-कुज़ीन डाइनिंग, प्लैटिनम कैफे प्रवेश और हिल्स बार'
                    : 'In-House Multicuisine Dining & Evening Lounge'}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
                  {lang === 'hi'
                    ? 'होटल श्री राम इंटरनेशनल अपने मेहमानों और स्थानीय आगंतुकों के लिए ताज़ा तैयार उत्तर भारतीय शाकाहारी एवं मांसाहारी भोजन, रूम सर्विस, ग्राउंड-फ्लोर प्लैटिनम कैफे प्रवेश और ऑन-साइट हिल्स बार एवं लाउंज की सुविधा प्रदान करता है।'
                    : 'From freshly prepared North Indian vegetarian and non-vegetarian meals to our ground-floor Platinum Cafe entrance frontage and the indoor Hills Bar & Lounge, Hotel Shri Ram International offers convenient on-site dining and room service in Anpara.'}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left Column: Two Authentic Property Dining & Bar Photographs */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs">
                    <div className="h-60 bg-[#14291E] overflow-hidden">
                      <img
                        src="/assets/hotel/dining/platinum-cafe-entrance.jpg"
                        alt="Ground-floor Platinum Cafe entrance canopy at Hotel Shri Ram International, Anpara"
                        width={1536}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold text-[#1B3B2B]">
                        Ground-Floor Entrance Canopy
                      </p>
                      <h3 className="text-lg font-semibold text-[#1C2420] mt-1">
                        {lang === 'hi'
                          ? 'प्लैटिनम कैफे एवं मुख्य प्रवेश'
                          : 'Platinum Cafe Frontage & Main Porch'}
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1.5 leading-relaxed">
                        {lang === 'hi'
                          ? 'औड़ी मोड़ स्थित होटल के मुख्य पोर्च पर प्लैटिनम कैफे साइनेज और स्वागत द्वार।'
                          : 'Welcoming ground-floor Platinum Cafe signage at the hotel’s main entrance porch at Auri More.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs">
                    <div className="h-60 bg-[#14291E] overflow-hidden">
                      <img
                        src="/assets/hotel/dining/hills-bar-lounge.jpg"
                        alt="Hills Bar and Lounge counter inside Hotel Shri Ram International, Anpara"
                        width={2000}
                        height={1325}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold text-[#1B3B2B]">
                        On-Site Bar & Lounge
                      </p>
                      <h3 className="text-lg font-semibold text-[#1C2420] mt-1">
                        {lang === 'hi'
                          ? 'हिल्स बार एवं इनडोर लाउंज'
                          : 'Hills Bar & Indoor Lounge Counter'}
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1.5 leading-relaxed">
                        {lang === 'hi'
                          ? 'होटल परिसर के भीतर मेहमानों के विश्राम के लिए सुसज्जित इन-हाउस बार और लाउंज।'
                          : 'Well-appointed indoor bar and lounge counter inside the property for evening relaxation.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Dining Highlights & Direct WhatsApp Dining Enquiry */}
                <div className="lg:col-span-5 bg-white border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1B3B2B] uppercase tracking-wider">
                      <Utensils className="w-4 h-4" />
                      <span>
                        {lang === 'hi'
                          ? 'भोजन एवं रूम सर्विस'
                          : 'Dining & Room Service Highlights'}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {HOTEL_CONFIG.diningHighlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h3 className="text-sm font-semibold text-[#1C2420]">
                              {lang === 'hi' ? item.hindiTitle : item.title}
                            </h3>
                            <span className="text-[11px] font-medium text-[#1B3B2B]">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-xs text-[#4A5550] leading-relaxed">
                            {lang === 'hi' ? item.hindiDesc : item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E5E0D8] space-y-3">
                    <p className="text-xs text-[#4A5550] leading-relaxed">
                      {lang === 'hi'
                        ? 'आज के उपलब्ध व्यंजनों, ग्रुप डाइनिंग या रूम सर्विस समय की जानकारी के लिए सीधे हमारे रिसेप्शन से संपर्क करें।'
                        : 'Planning a family meal, group dinner, or room-service order during your stay? Connect directly with our front desk for today’s freshly prepared offerings.'}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppClickToChatUrl(
                          'Hello Hotel Shri Ram International Team (Auri More, Anpara),\n\nI would like to enquire about restaurant dining hours, available cuisines, and meal options.\n\nThank you.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                        <span>
                          {lang === 'hi'
                            ? 'व्हाट्सएप डाइनिंग पूछताछ'
                            : 'Dining Enquiry on WhatsApp'}
                        </span>
                      </a>

                      <a
                        href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                        className="inline-flex items-center gap-1.5 px-4 py-3 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg transition-colors tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#1B3B2B]" />
                        <span>{HOTEL_CONFIG.contact.mobileDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION D: FACILITIES AND AMENITIES + BANQUET HALL SPOTLIGHT */}
          <section
            id="facilities"
            className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                  {lang === 'hi'
                    ? 'सुविधाएं एवं सेवाएं'
                    : 'Facilities & Guest Amenities'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'आपकी सुविधा और आराम के लिए संपूर्ण व्यवस्था'
                    : 'Thoughtful Amenities for Business, Family & Event Stays'}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
                  {lang === 'hi'
                    ? 'होटल श्री राम इंटरनेशनल में वातानुकूलित कमरे, निःशुल्क वाई-फाई, ऑन-साइट पार्किंग, लॉन्ड्री, लिफ्ट, पावर बैकअप और पारिवारिक व व्यावसायिक कार्यक्रमों के लिए इनडोर बैंक्वेट हॉल उपलब्ध है।'
                    : 'Everything you need for a comfortable stay at Auri More, Anpara—from air-conditioned rooms, free internet access, elevator service, and backup power generation to on-site parking and indoor banquet facilities.'}
                </p>
              </div>

              {/* Indoor Banquet & Function Hall Feature Banner */}
              <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-h-[280px] sm:min-h-[340px] bg-[#14291E] overflow-hidden">
                    <img
                      src="/assets/hotel/facilities/banquet-conference-hall.jpg"
                      alt="Indoor banquet and function hall at Hotel Shri Ram International, Anpara"
                      width={2560}
                      height={1536}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
                    <p className="text-xs font-semibold text-[#1B3B2B] uppercase tracking-wider">
                      {lang === 'hi'
                        ? 'समारोह एवं बैंक्वेट हॉल'
                        : 'Celebrations, Receptions & Meetings'}
                    </p>
                    <h3
                      className="text-2xl sm:text-3xl font-semibold text-[#1C2420]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                    >
                      {lang === 'hi'
                        ? 'इनडोर बैंक्वेट एवं समारोह हॉल'
                        : 'In-House Banquet & Function Hall at Auri More'}
                    </h3>
                    <p className="text-sm text-[#4A5550] leading-relaxed">
                      {lang === 'hi'
                        ? 'विवाह समारोह, पारिवारिक उत्सव, रिसेप्शन और कॉर्पोरेट बैठकों के लिए हमारे होटल में विशाल इनडोर बैंक्वेट हॉल, इन-हाउस कैटरिंग और अतिथियों के ठहरने के लिए 40 कमरों की सुविधा एक ही छत के नीचे उपलब्ध है।'
                        : 'Host weddings, receptions, family milestones, and corporate gatherings in our spacious indoor banquet hall. Combine event hosting with in-house multicuisine catering and 40 guest rooms for out-of-town attendees.'}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectRoomForEnquiry(
                            HOTEL_CONFIG.roomPreferences[2].id,
                            'Group / Banquet Event Enquiry'
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        <Calendar className="w-4 h-4 text-[#C5A059]" />
                        <span>
                          {lang === 'hi'
                            ? 'बैंक्वेट एवं इवेंट पूछताछ'
                            : 'Enquire for Banquet & Events'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 9 Confirmed Amenities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {HOTEL_CONFIG.verifiedFacilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#C5A059] transition-colors rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-white border border-[#E5E0D8] flex items-center justify-center">
                          {getFacilityIcon(fac.id)}
                        </div>
                        <span className="text-xs font-medium text-[#4A5550]">
                          {fac.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#1C2420]">
                        {lang === 'hi' ? fac.hindiTitle : fac.title}
                      </h3>
                      <p className="text-sm text-[#4A5550] mt-2 leading-relaxed">
                        {lang === 'hi' ? fac.hindiDescription : fac.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION E: AUTHENTIC HOTEL PHOTO GALLERY */}
          <section
            id="gallery"
            className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                    {lang === 'hi' ? 'फोटो गैलरी' : 'Hotel Photo Gallery'}
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? 'होटल श्री राम इंटरनेशनल की वास्तविक झलकियां'
                      : 'Explore Hotel Shri Ram International, Anpara'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5550] mt-2.5 leading-relaxed">
                    {lang === 'hi'
                      ? 'औड़ी मोड़ स्थित हमारे होटल भवन, मुख्य प्रवेश द्वार, अतिथि कमरे, हिल्स बार और बैंक्वेट हॉल की वास्तविक तस्वीरें देखें।'
                      : 'Browse authentic photographs of our building exterior at Auri More, the Platinum Cafe entrance canopy, furnished guest rooms, Hills Bar & Lounge, and our indoor banquet hall.'}
                  </p>
                </div>

                {/* Gallery Category Filter */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {galleryCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setGalleryCategory(cat);
                        setLightboxIndex(null);
                      }}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        galleryCategory === cat
                          ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                          : 'bg-white text-[#4A5550] border-[#D5CFC4] hover:text-[#1C2420]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGallery.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    className="group bg-white border border-[#E5E0D8] hover:border-[#C5A059] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs cursor-pointer transition-colors"
                  >
                    <div className="relative h-64 bg-[#14291E] overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.title}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute top-3 left-3 text-xs font-medium text-white bg-black/55 px-2.5 py-1 rounded">
                        {item.category}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(idx);
                        }}
                        aria-label={`Open ${item.title} in lightbox`}
                        className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/70 hover:bg-black/85 text-[#FAF8F5] text-xs font-medium rounded-lg border border-white/20 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>{lang === 'hi' ? 'बड़ा देखें' : 'View Photo'}</span>
                      </button>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-semibold text-[#1C2420]">
                        {lang === 'hi' ? item.hindiTitle : item.title}
                      </h3>
                      <p className="text-xs text-[#4A5550] mt-1.5 leading-relaxed">
                        {lang === 'hi' ? item.hindiSubtitle : item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION F: REVIEWS AND RATINGS */}
          <GuestExperiencesSection lang={lang} />

          {/* SECTION G: LOCATION & GOOGLE MAPS */}
          <LocationMapSection lang={lang} />

          {/* SECTION H (Part 1): WHATSAPP BOOKING ENQUIRY */}
          <WhatsAppBookingSection
            lang={lang}
            preselectedRoomPreference={selectedRoomPref}
            prefilledDraft={prefilledDraft}
          />

          {/* FREQUENTLY ASKED QUESTIONS */}
          <section
            id="faqs"
            className="py-16 md:py-20 bg-[#FAF8F5] border-b border-[#E5E0D8]"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                  {lang === 'hi'
                    ? 'सामान्य प्रश्न (FAQs)'
                    : 'Frequently Asked Questions'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'बुकिंग, समय और सुविधाओं से जुड़ी जानकारी'
                    : 'Helpful Information for Your Stay in Anpara'}
                </h2>
              </div>

              <div className="space-y-3.5">
                {HOTEL_CONFIG.verifiedFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                      >
                        <span className="text-sm sm:text-base font-semibold text-[#1C2420]">
                          {lang === 'hi' ? faq.hindiQ : faq.q}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full bg-[#F3EFEA] text-[#1B3B2B] flex items-center justify-center shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 bg-[#1B3B2B] text-white' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-[#4A5550] leading-relaxed border-t border-[#F3EFEA]">
                          {lang === 'hi' ? faq.hindiA : faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION H (Part 2): DIRECT CONTACT SECTION */}
          <section
            id="contact"
            className="py-16 md:py-24 bg-white border-b border-[#E5E0D8]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <p className="text-xs font-semibold tracking-wider text-[#1B3B2B] uppercase mb-2">
                  {lang === 'hi' ? 'संपर्क एवं रिसेप्शन' : 'Contact & Reception'}
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {lang === 'hi'
                    ? 'होटल श्री राम इंटरनेशनल (अनपरा) से सीधे जुड़ें'
                    : 'Get in Touch With Our Front Desk'}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] mt-3 leading-relaxed">
                  {lang === 'hi'
                    ? 'कमरे की बुकिंग, बैंक्वेट हॉल या दिशा-निर्देशों के लिए व्हाट्सएप, मोबाइल, लैंडलाइन या ईमेल के माध्यम से हमसे संपर्क करें।'
                    : 'Whether you are planning an overnight transit stay, a corporate visit to Anpara’s power projects, or a family celebration, our reception team is ready to assist you.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Mobile & WhatsApp Card */}
                <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center mb-4">
                      <MessageSquare className="w-5 h-5 text-[#C5A059]" />
                    </div>
                    <p className="text-xs text-[#4A5550]">
                      Mobile & WhatsApp Reservations
                    </p>
                    <p className="text-lg font-semibold text-[#1C2420] mt-1 tabular-nums">
                      {HOTEL_CONFIG.contact.mobileDisplay}
                    </p>
                    <p className="text-xs text-[#4A5550] mt-2 leading-relaxed">
                      Direct line for quick room availability, tariff quotes, and WhatsApp assistance.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex items-center gap-3">
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1B3B2B] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                      className="text-xs font-semibold text-[#1C2420] hover:underline"
                    >
                      Call Now
                    </a>
                  </div>
                </div>

                {/* Landline Card */}
                <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#F3EFEA] text-[#1B3B2B] flex items-center justify-center mb-4">
                      <Phone className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-[#4A5550]">
                      Front Desk Landline
                    </p>
                    <p className="text-lg font-semibold text-[#1C2420] mt-1 tabular-nums">
                      {HOTEL_CONFIG.contact.landlineDisplay}
                    </p>
                    <p className="text-xs text-[#4A5550] mt-2 leading-relaxed">
                      Reception telephone line for local Anpara and Sonbhadra enquiries.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
                    <a
                      href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                      className="text-xs font-semibold text-[#1B3B2B] hover:underline tabular-nums"
                    >
                      Dial {HOTEL_CONFIG.contact.landlineDisplay}
                    </a>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#F3EFEA] text-[#1B3B2B] flex items-center justify-center mb-4">
                      <Mail className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-[#4A5550]">Email Address</p>
                    <p className="text-sm font-semibold text-[#1C2420] mt-1 break-all">
                      {HOTEL_CONFIG.contact.email}
                    </p>
                    <p className="text-xs text-[#4A5550] mt-2 leading-relaxed">
                      For corporate travel bookings, group stays, and official correspondence.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
                    <a
                      href={`mailto:${HOTEL_CONFIG.contact.email}`}
                      className="text-xs font-semibold text-[#1B3B2B] hover:underline"
                    >
                      Send an Email
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#F3EFEA] text-[#1B3B2B] flex items-center justify-center mb-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-[#4A5550]">Hotel Address</p>
                    <p className="text-sm font-semibold text-[#1C2420] mt-1">
                      Auri More, Near Police Station
                    </p>
                    <p className="text-xs text-[#4A5550] mt-1 leading-relaxed">
                      Anpara, Sonbhadra, Uttar Pradesh 231225, India
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
                    <a
                      href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1B3B2B] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Get Google Maps Directions</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* SECTION I: FULL-WIDTH HOSPITALITY FOOTER */}
        <footer className="bg-[#152D21] text-[#D5CFC4] border-t border-[#C5A059]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
              {/* Brand & Description */}
              <div className="md:col-span-5 space-y-3.5">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/hotel/branding/sri-monogram.svg"
                    alt="Hotel Shri Ram International Monogram"
                    width={38}
                    height={38}
                    className="w-9 h-9 rounded-lg border border-[#C5A059]/40"
                  />
                  <span
                    className="text-xl font-semibold text-[#FAF8F5]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {HOTEL_CONFIG.name}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D5CFC4] max-w-sm leading-relaxed">
                  Welcoming business travellers, power-project visitors, and families at Auri More, Near Police Station, Anpara, Sonbhadra, Uttar Pradesh 231225.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#C5A059] hover:bg-[#B58F47] text-[#14241B] text-xs font-semibold rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Reception</span>
                  </a>
                  <a
                    href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/15 text-[#FAF8F5] text-xs font-medium rounded-lg transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="md:col-span-3 space-y-2.5 text-xs">
                <p className="font-semibold text-[#FAF8F5] uppercase tracking-wider">
                  Quick Navigation
                </p>
                <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="hover:text-[#E6C98F] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#booking"
                      className="text-[#E6C98F] font-semibold hover:underline"
                    >
                      Book Your Stay
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact & Timings */}
              <div className="md:col-span-4 space-y-2.5 text-xs">
                <p className="font-semibold text-[#FAF8F5] uppercase tracking-wider">
                  Contact & Reception
                </p>
                <p className="leading-relaxed">{HOTEL_CONFIG.address.full}</p>
                <p className="tabular-nums">
                  Mobile / WhatsApp:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
                    className="text-[#E6C98F] font-semibold hover:underline"
                  >
                    {HOTEL_CONFIG.contact.mobileDisplay}
                  </a>
                </p>
                <p className="tabular-nums">
                  Landline:{' '}
                  <a
                    href={`tel:${HOTEL_CONFIG.contact.landlineTel}`}
                    className="text-[#E6C98F] font-semibold hover:underline"
                  >
                    {HOTEL_CONFIG.contact.landlineDisplay}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="text-[#E6C98F] hover:underline break-all"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </p>
                <p className="pt-1 text-[#D5CFC4] tabular-nums">
                  Check-in: {HOTEL_CONFIG.timings.checkIn} · Check-out:{' '}
                  {HOTEL_CONFIG.timings.checkOut}
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D5CFC4]">
              <p>
                © {new Date().getFullYear()} {HOTEL_CONFIG.name}, Auri More,
                Anpara, Sonbhadra – 231225. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C98F] transition-colors"
                >
                  Google Maps
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.justdial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C98F] transition-colors"
                >
                  Justdial
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={HOTEL_CONFIG.ratingsAndSources.tripadvisor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C98F] transition-colors"
                >
                  Tripadvisor
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* FLOATING DESKTOP QUICK-ACTION DOCK */}
        <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-2.5">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp"
            aria-label="Chat on WhatsApp"
            className="w-11 h-11 rounded-full bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] border border-[#C5A059]/50 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
          >
            <MessageSquare className="w-5 h-5 text-[#C5A059]" />
          </a>

          <a
            href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
            title="Call Front Desk"
            aria-label="Call Front Desk"
            className="w-11 h-11 rounded-full bg-white hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] flex items-center justify-center shadow-lg transition-transform hover:scale-105"
          >
            <Phone className="w-4 h-4 text-[#1B3B2B]" />
          </a>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C5A059] hover:bg-[#B58F47] text-[#14241B] font-semibold text-xs shadow-lg transition-transform hover:scale-105"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'कमरा बुक करें' : 'Book Your Stay'}</span>
          </a>
        </div>

        {/* MOBILE STICKY BOTTOM CONVERSION BAR (<= 15% Viewport Cap) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#152D21] border-t border-[#C5A059]/40 px-3 py-2 shadow-xl">
          <div className="grid grid-cols-4 gap-1.5 text-center">
            <a
              href={`tel:${HOTEL_CONFIG.contact.mobileTel}`}
              className="py-2 px-1 bg-white/10 text-[#FAF8F5] rounded-lg text-[11px] font-medium flex flex-col items-center justify-center gap-0.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{lang === 'hi' ? 'कॉल' : 'Call'}</span>
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-1 bg-[#1B3B2B] border border-[#C5A059]/40 text-[#FAF8F5] rounded-lg text-[11px] font-semibold flex flex-col items-center justify-center gap-0.5"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>WhatsApp</span>
            </a>

            <a
              href={HOTEL_CONFIG.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-1 bg-white/10 text-[#FAF8F5] rounded-lg text-[11px] font-medium flex flex-col items-center justify-center gap-0.5"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{lang === 'hi' ? 'मैप' : 'Map'}</span>
            </a>

            <a
              href="#booking"
              className="py-2 px-1 bg-[#C5A059] text-[#14241B] rounded-lg text-[11px] font-bold flex flex-col items-center justify-center gap-0.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'बुक करें' : 'Book'}</span>
            </a>
          </div>
        </div>

        {/* ROOM DETAILS MODAL */}
        {activeRoomModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeRoomModal.label}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveRoomModal(null)}
          >
            <div
              className="bg-white border border-[#E5E0D8] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-[#152D21] text-[#FAF8F5] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#E6C98F] font-medium">
                    {activeRoomModal.categoryTag}
                  </span>
                  <h3
                    className="text-xl font-semibold"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {lang === 'hi'
                      ? activeRoomModal.hindiLabel
                      : activeRoomModal.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRoomModal(null)}
                  aria-label="Close room details"
                  className="p-1.5 text-[#D5CFC4] hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
                <div className="h-60 bg-[#13281E] rounded-xl overflow-hidden">
                  <img
                    src={activeRoomModal.imageSrc}
                    alt={activeRoomModal.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                    <span className="text-[#4A5550] block">Occupancy</span>
                    <strong className="text-[#1C2420] mt-0.5 block">
                      {activeRoomModal.occupancy}
                    </strong>
                  </div>
                  <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                    <span className="text-[#4A5550] block">Bedding</span>
                    <strong className="text-[#1C2420] mt-0.5 block">
                      {activeRoomModal.bedding}
                    </strong>
                  </div>
                  <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                    <span className="text-[#4A5550] block">Climate Control</span>
                    <strong className="text-[#1C2420] mt-0.5 block">
                      {activeRoomModal.climateControl}
                    </strong>
                  </div>
                </div>

                <p className="text-sm text-[#4A5550] leading-relaxed">
                  {lang === 'hi'
                    ? activeRoomModal.hindiDescription
                    : activeRoomModal.description}
                </p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B] mb-2.5">
                    Room Amenities & Inclusions
                  </h4>
                  <ul className="space-y-2">
                    {activeRoomModal.inclusions.map((inc, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-xs text-[#1C2420]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveRoomModal(null)}
                    className="px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const id = activeRoomModal.id;
                      setActiveRoomModal(null);
                      handleSelectRoomForEnquiry(id);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                    <span>Enquire Availability on WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* GALLERY LIGHTBOX MODAL WITH NEXT / PREVIOUS NAVIGATION */}
        {activeLightboxItem && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="bg-[#152D21] border border-[#C5A059]/40 rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-[#E6C98F]">
                    {activeLightboxItem.category} · {lightboxIndex + 1} /{' '}
                    {filteredGallery.length}
                  </span>
                  <h3 className="text-base font-semibold text-[#FAF8F5]">
                    {lang === 'hi'
                      ? activeLightboxItem.hindiTitle
                      : activeLightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo lightbox"
                  className="p-2 text-[#D5CFC4] hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative p-4 sm:p-6 bg-[#0F2218] flex items-center justify-center min-h-[320px] max-h-[72vh]">
                {filteredGallery.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredGallery.length) %
                          filteredGallery.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-5 p-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}

                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="max-h-[64vh] w-auto object-contain rounded-lg"
                />

                {filteredGallery.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredGallery.length
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-5 p-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="px-5 py-3.5 bg-[#11231A] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D5CFC4]">
                <span>
                  {lang === 'hi'
                    ? activeLightboxItem.hindiSubtitle
                    : activeLightboxItem.subtitle}
                </span>
                <span className="text-[#E6C98F]">
                  Hotel Shri Ram International, Anpara
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
