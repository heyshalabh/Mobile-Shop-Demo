/* ==========================================================================
   MOBIX MOBILE HUB — CENTRALIZED CONFIGURATION & DATA FILE
   ==========================================================================
   Edit this single file to update store details, contact numbers, WhatsApp,
   Google Maps links, Formspree endpoint, prices, offers, products, repairs,
   accessories, owner info, and customer review placeholders.
   NOTE: All placeholder values below are fictional/sample data and should
   be replaced with verified store information before publishing live.
   ========================================================================== */

const MOBIX_CONFIG = {
  // ---- Store Identity ----
  storeName: "MOBIX MOBILE HUB",
  logoPrimary: "MOBIX",
  logoSecondary: "MOBILE HUB",
  tagline: "Your Next Phone. Your Best Deal.",
  city: "Raipur, Chhattisgarh, India",
  shortLocation: "Raipur, Chhattisgarh",

  // ---- Owner Profile (Placeholder — replace with real details) ----
  owner: {
    name: "Rahul Verma",
    designation: "Founder, MOBIX MOBILE HUB",
    photo: "assets/images/owner.png", // Replace with real photo e.g. "assets/images/owner.jpg"
    message:
      "Every customer deserves the right device, the right advice and a service they can trust.",
    
  },

  // ---- Contact Information (Placeholders) ----
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210", // Digits only with country code (no +, no spaces)
  whatsappDefaultMessage:
    "Hi MOBIX MOBILE HUB! I found your website and would like to enquire about your products and services.",
  email: "hello@mobixmobile.in",
  address: "Shop No. 12, Shankar Nagar, Raipur, Chhattisgarh 492001",
  hours: "Mon – Sun: 10:30 AM – 9:00 PM (Placeholder — confirm timings)",
  repairAvailability:
    "Same-day inspection available for common issues (confirm exact turnaround with store).",

  // ---- Google Maps Configuration (Editable) ----
  // Replace embedUrl with the iframe src from Google Maps -> Share -> Embed a map
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Shankar+Nagar,+Raipur,+Chhattisgarh,+India&output=embed",
  // Replace directionsUrl with your exact Google Maps share/directions link
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Shankar+Nagar,+Raipur,+Chhattisgarh,+India",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shankar+Nagar+Raipur+Chhattisgarh",

  // ---- Social Links (Replace with actual profile URLs) ----
  social: {
    instagram: "https://instagram.com/mobixmobilehub",
    facebook: "https://facebook.com/mobixmobilehub"
  },

  // ---- Formspree Enquiry Endpoint ----
  // Replace YOUR_FORM_ID with your real Formspree ID from https://formspree.io/
  formspreeEndpoint: "https://formspree.io/f/xzegyoak",

  // ---- Agency Credit ----
  agencyName: "KRE8IQ",
  agencyUrl: "https://kre8iq.com", // Editable agency website URL

  // ---- Fallback Image ----
  fallbackImage: "assets/images/product-fallback.svg",

  // ---- Hero Showcase Images (Official manufacturer renders) ----
  heroShowcase: {
    primary: {
      name: "Apple iPhone 16 Pro",
      image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121031-iphone-16-pro.png",
      alt: "Apple iPhone 16 Pro smartphone"
    },
    secondaryLeft: {
      name: "OnePlus 13",
      image: "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-blue.png",
      alt: "OnePlus 13 smartphone"
    },
    secondaryRight: {
      name: "Nothing Phone (3)",
      image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/Arbok-Primary-White.png?v=1750844123",
      alt: "Nothing Phone (3) smartphone"
    }
  }
};

/* ==========================================================================
   EDITABLE PROMOTIONAL OFFERS BANNER CARDS
   No fabricated discount percentages — use customizable showroom labels.
   ========================================================================== */
const MOBIX_OFFERS = [
  {
    tag: "SPECIAL SHOWROOM OFFER",
    title: "Special Smartphone Deals",
    description: "Ask in-store for current deals across flagship and mid-range phones.",
    icon: "sparkles"
  },
  {
    tag: "SPECIAL SHOWROOM OFFER",
    title: "Exchange Offers",
    description: "Bring your existing device for a transparent in-store evaluation.",
    icon: "repeat"
  },
  {
    tag: "SPECIAL SHOWROOM OFFER",
    title: "Accessories Combos",
    description: "Pair your new smartphone with cases, chargers, and audio essentials.",
    icon: "package"
  },
  {
    tag: "SPECIAL SHOWROOM OFFER",
    title: "Pre-Owned Phone Deals",
    description: "Value-packed second-hand smartphones inspected before sale.",
    icon: "badge-check"
  }
];

/* ==========================================================================
   NEW SMARTPHONES CATALOG (Editable Array)
   Categories supported: All | Apple | Samsung | OnePlus | Nothing | Redmi
   ========================================================================== */
const MOBIX_SMARTPHONES = [
  {
    id: "iphone-16-pro",
    brand: "Apple",
    model: "Apple iPhone 16 Pro",
    summary: "Titanium build, Pro camera system, and flagship A18 Pro performance.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121031-iphone-16-pro.png",
    fit: "contain",
    alt: "Apple iPhone 16 Pro official product image"
  },
  {
    id: "iphone-16",
    brand: "Apple",
    model: "Apple iPhone 16",
    summary: "Super Retina XDR display, dual-camera versatility, and Camera Control.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-16.png",
    fit: "contain",
    alt: "Apple iPhone 16 official product image"
  },
  {
    id: "galaxy-s25-ultra",
    brand: "Samsung",
    model: "Samsung Galaxy S25 Ultra",
    summary: "Flagship Galaxy AI features, S Pen productivity, and pro-grade optics.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://images.samsung.com/in/smartphones/galaxy-s25-ultra/images/galaxy-s25-ultra-features-kv.jpg",
    fit: "cover",
    alt: "Samsung Galaxy S25 Ultra official product visual"
  },
  {
    id: "galaxy-s25",
    brand: "Samsung",
    model: "Samsung Galaxy S25",
    summary: "Compact flagship ergonomics, vivid AMOLED display, and sleek design.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://images.samsung.com/in/smartphones/galaxy-s25/images/galaxy-s25-features-kv.jpg",
    fit: "cover",
    alt: "Samsung Galaxy S25 official product visual"
  },
  {
    id: "oneplus-13",
    brand: "OnePlus",
    model: "OnePlus 13",
    summary: "Ultra-smooth flagship speed, fast charging, and Hasselblad-tuned cameras.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-blue.png",
    fit: "contain",
    alt: "OnePlus 13 official product image"
  },
  {
    id: "oneplus-nord-5",
    brand: "OnePlus",
    model: "OnePlus Nord 5",
    summary: "Balanced everyday power, crisp OLED display, and fast charging convenience.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://www.oneplus.in/content/dam/oneplus/2025/product-station/nord-5/specs/OnePlusNord5-white.png",
    fit: "contain",
    alt: "OnePlus Nord 5 official product image"
  },
  {
    id: "nothing-phone-3",
    brand: "Nothing",
    model: "Nothing Phone (3)",
    summary: "Iconic transparent aesthetic, clean OS experience, and standout lighting.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/Arbok-Primary-White.png?v=1750844123",
    fit: "contain",
    alt: "Nothing Phone (3) official product image"
  },
  {
    id: "redmi-note-14-pro-plus",
    brand: "Redmi",
    model: "Redmi Note 14 Pro+",
    summary: "Curved high-refresh display, strong durability, and high-resolution camera.",
    price: "₹XX,XXX",
    availability: "Check Availability",
    image: "https://i02.appmifile.com/145_operatorx_operatorx_opx/10/01/2025/b381ab467340baace69840496f8cdfd3.png",
    fit: "contain",
    alt: "Redmi Note 14 Pro+ official product image"
  }
];

/* ==========================================================================
   PRE-OWNED / SECOND-HAND SMARTPHONES (Sample Editable Cards)
   ========================================================================== */
const MOBIX_PREOWNED = [
  {
    id: "po-iphone-15-pro",
    brand: "Apple",
    model: "Apple iPhone 15 Pro",
    storage: "128 GB / 256 GB (Placeholder)",
    condition: "Excellent",
    batteryHealth: "XX% (Confirm in-store)",
    price: "₹XX,XXX",
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_pro.png",
    fit: "contain",
    alt: "Pre-owned Apple iPhone 15 Pro"
  },
  {
    id: "po-iphone-14",
    brand: "Apple",
    model: "Apple iPhone 14",
    storage: "128 GB (Placeholder)",
    condition: "Good",
    batteryHealth: "XX% (Confirm in-store)",
    price: "₹XX,XXX",
    image: "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111850_iphone-14_1.png",
    fit: "contain",
    alt: "Pre-owned Apple iPhone 14"
  },
  {
    id: "po-oneplus-12",
    brand: "OnePlus",
    model: "OnePlus 12",
    storage: "256 GB (Placeholder)",
    condition: "Excellent",
    batteryHealth: null,
    price: "₹XX,XXX",
    image: "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-green.png",
    fit: "contain",
    alt: "Pre-owned OnePlus 12"
  },
  {
    id: "po-samsung-flagship",
    brand: "Samsung",
    model: "Samsung Galaxy Flagship Series",
    storage: "256 GB (Placeholder)",
    condition: "Good",
    batteryHealth: null,
    price: "₹XX,XXX",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
    fit: "cover",
    alt: "Pre-owned Samsung Galaxy smartphone"
  }
];

/* ==========================================================================
   REPAIR & SERVICE CARDS (No unverified authorization claims)
   ========================================================================== */
const MOBIX_REPAIRS = [
  {
    title: "Display & Screen Replacement",
    description: "Cracked glass, dead pixels, or unresponsive touch panel checks.",
    icon: "smartphone"
  },
  {
    title: "Battery Replacement",
    description: "Diagnostics and replacements for fast drain or swollen batteries.",
    icon: "battery-charging"
  },
  {
    title: "Charging Port Repair",
    description: "Loose connections, slow charging, or damaged USB-C/Lightning ports.",
    icon: "zap"
  },
  {
    title: "Speaker & Microphone Issues",
    description: "Low call volume, muffled audio, or earpiece clarity troubleshooting.",
    icon: "volume-2"
  },
  {
    title: "Camera Repair",
    description: "Blurry focus, cracked camera lens glass, or sensor inspection.",
    icon: "camera"
  },
  {
    title: "Software & Performance Issues",
    description: "OS updates, lag optimization, backups, and boot-loop assistance.",
    icon: "cpu"
  },
  {
    title: "Water Damage Inspection",
    description: "Internal cleaning and diagnostic assessment after liquid exposure.",
    icon: "droplets"
  },
  {
    title: "General Phone Servicing",
    description: "Routine check-ups, button repairs, and preventive hardware care.",
    icon: "wrench"
  }
];

/* ==========================================================================
   ACCESSORIES & GADGETS (10 distinct items with Unsplash photography)
   ========================================================================== */
const MOBIX_ACCESSORIES = [
  {
    name: "Wireless Earbuds",
    description: "Compact TWS audio for calls, music, and everyday commutes.",
    price: "₹X,XXX",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80",
    alt: "Wireless earbuds in charging case"
  },
  {
    name: "Premium Headphones",
    description: "Over-ear comfort with rich stereo sound and noise isolation.",
    price: "₹X,XXX",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    alt: "Premium over-ear wireless headphones"
  },
  {
    name: "Bluetooth Speakers",
    description: "Portable wireless speakers built for clear indoor and outdoor audio.",
    price: "₹X,XXX",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
    alt: "Portable Bluetooth speaker"
  },
  {
    name: "Smartwatches",
    description: "Track workouts, notifications, and daily wellness from your wrist.",
    price: "₹X,XXX",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    alt: "Modern minimalist smartwatch"
  },
  {
    name: "Power Banks",
    description: "Reliable portable backup power for travel and long workdays.",
    price: "₹X,XXX",
    image: "https://images.unsplash.com/photo-1599708413980-a4310602be62?auto=format&fit=crop&w=800&q=80",
    alt: "Portable power bank battery pack"
  },
  {
    name: "Fast Chargers",
    description: "High-speed wall adapters compatible with modern smartphones.",
    price: "₹XXX",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
    alt: "Fast smartphone wall charger"
  },
  {
    name: "USB Cables",
    description: "Durable braided USB-C and fast-sync charging cables.",
    price: "₹XXX",
    image: "https://images.unsplash.com/photo-1649959223405-f927e0fc1e05?auto=format&fit=crop&w=800&q=80",
    alt: "Durable USB charging cable"
  },
  {
    name: "Phone Cases",
    description: "Protective slim, silicone, and shock-resistant back covers.",
    price: "₹XXX",
    image: "https://images.unsplash.com/photo-1615790166084-59ace2ae5ba2?auto=format&fit=crop&w=800&q=80",
    alt: "Protective smartphone case"
  },
  {
    name: "Screen Protectors",
    description: "Tempered glass and edge-to-edge display protection options.",
    price: "₹XXX",
    image: "https://images.unsplash.com/photo-1628815113969-0487917fc6a1?auto=format&fit=crop&w=800&q=80",
    alt: "Smartphone display glass protection"
  },
  {
    name: "Other Smart Gadgets",
    description: "Smart home speakers, car mounts, fitness bands, and more.",
    price: "₹X,XXX",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=800&q=80",
    alt: "Smart home speaker gadget"
  }
];

/* ==========================================================================
   WHY CHOOSE US (Four authentic feature blocks — no fake stats/awards)
   ========================================================================== */
const MOBIX_WHY_US = [
  {
    title: "Multiple Smartphone Options",
    description:
      "Compare popular models across Apple, Samsung, OnePlus, Nothing, and Redmi in one showroom.",
    icon: "layers"
  },
  {
    title: "Affordable Pre-Owned Devices",
    description:
      "Explore budget-friendly second-hand options with transparent condition checks before you buy.",
    icon: "tag"
  },
  {
    title: "Reliable Repair Assistance",
    description:
      "Get everyday hardware and software issues inspected by experienced technicians.",
    icon: "shield-check"
  },
  {
    title: "Accessories Under One Roof",
    description:
      "Pick up chargers, audio gear, smartwatches, cables, and protection essentials together.",
    icon: "headphones"
  }
];

/* ==========================================================================
   CUSTOMER REVIEWS (Editable Placeholder Cards)
   IMPORTANT: Replace with genuine verified customer reviews before going live.
   ========================================================================== */
const MOBIX_REVIEWS = [
  {
    name: "Rajesh Kumar Sahu",
    rating: 5,
    label: "",
    text:
      "Bought a new smartphone from here. Great collection, reasonable pricing and the staff was really helpful. Overall a very good experience!"
  },
  {
    name: "Amit Singh",
    rating: 5,
    label: "",
    text:
      "Got my phone screen repaired and honestly the service was smooth. They explained everything properly and the work was done nicely. Highly recommended!"
  },
  {
    name: "Priya Verma",
    rating: 5,
    label: "",
    text:
      "Good collection of phones and accessories. I also found some really good deals here. Definitely worth visiting if you're looking for a new phone."
  }
];
