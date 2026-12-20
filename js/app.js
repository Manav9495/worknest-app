/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest mobile web app (PWA). Main (home) screen modelled on the supplied
   reference home screen: offer carousel, quick-actions band, workspace
   categories, Available Nearby, per-category space carousels, Up Next and
   Featured Gallery, with a floating pill tab bar. Space detail, booking
   panel, FAQ, testimonials and modals follow the WorkNest website design.
   Shares the same localStorage session and bookings as the website when served
   from the same origin (serve the Projects folder, not this folder alone):
   worknest_user = logged-in member, worknest_bookings = confirmed bookings. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };
  var img = function (id, w) { return "https://images.unsplash.com/" + id + "?q=80&w=" + (w || 900) + "&auto=format&fit=crop"; };

  var P_LOUNGE = "photo-1497366216548-37526070297c";
  var P_GLASS = "photo-1497366811353-6870744d04b2";
  var P_DESKS = "photo-1524758631624-e2822e304c36";
  var P_BOARD = "photo-1568992687947-868a62a9f521";
  var P_CAFE = "photo-1521017432531-fbd92d768814";
  var P_WINDOWS = "photo-1497366754035-f200968a6e72";
  var P_TEAM = "photo-1522071820081-009f0129c71c";
  var P_CLINIC = "photo-1629909615184-74f495363b67";
  var P_STUDIO = "photo-1598488035139-bdbb2231ce04";
  var P_WAREHOUSE = "photo-1553413077-190dd305871c";

  /* Space data mirrors the website's space-detail data (same properties, prices,
     galleries, descriptions, amenities and property facts). */
  var SPACES = [
    { id: "sohna-road", name: "Sohna Road, Gurugram", area: "Near Cyber Hub, Gurugram", price: 8500, rating: 4.8, reviews: 127, lat: 28.45, lng: 77.028, img: P_LOUNGE, gallery: [P_LOUNGE, P_DESKS, P_GLASS, P_BOARD, P_CAFE, P_WINDOWS], cats: ["coworking"], tags: ["Near Cyber Hub", "Premium amenities", "24x7 access"], desc1: "A premium WorkNest two minutes from Cyber Hub, spread across three furnished floors with private cabins, dedicated desks and a sound-treated meeting suite.", desc2: "The lounge keeps coffee, printing and phone booths on every floor, and the front desk team handles guests, parcels and mail for members.", amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Glass meeting rooms for 4 to 14 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Two-wheeler parking included", "Staffed reception, 8 AM to 10 PM"], facts: { floors: "3rd to 5th", avail: "Immediate", lease: "Rolling monthly, no lock-in" } },
    { id: "connaught-place", name: "Connaught Place, Delhi", area: "Inner Circle, Connaught Place", price: 12000, rating: 4.9, reviews: 203, lat: 28.6315, lng: 77.2167, img: P_GLASS, gallery: [P_GLASS, P_LOUNGE, P_TEAM, P_CAFE, P_DESKS, P_BOARD], cats: ["coworking", "virtual"], tags: ["Central Delhi", "24x7 access", "Metro at the door"], desc1: "A landmark WorkNest in the middle of Connaught Place, built for firms that want a prestigious central Delhi address with round the clock access.", desc2: "Boardrooms, funded startups and virtual office clients share the floor, with the metro interchange a two minute walk from the lobby.", amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Boardrooms for 6 to 18 people", "Virtual office address and mail handling", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and interview rooms", "Metro interchange, 2 minutes away", "Staffed reception, 8 AM to 10 PM"], facts: { floors: "2nd to 6th", avail: "Within 7 days", lease: "Monthly, quarterly or annual" } },
    { id: "hitec-city", name: "HITEC City, Hyderabad", area: "Cybertowers, HITEC City", price: 6500, rating: 4.7, reviews: 98, lat: 17.445, lng: 78.391, img: P_CAFE, gallery: [P_CAFE, P_TEAM, P_WINDOWS, P_DESKS, P_LOUNGE, P_GLASS], cats: ["coworking", "studio"], tags: ["Tech hub", "Flexible plans", "Cafe workspace"], desc1: "A bright cafe style WorkNest inside HITEC City, made for product teams who want flexible desks near the tech park without a long lease.", desc2: "Open rows, team tables and a large cafe floor keep the energy up, while phone booths and meeting rooms handle calls and reviews.", amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Team tables for 4 to 12 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Two-wheeler parking included", "Staffed reception, 8 AM to 10 PM"], facts: { floors: "1st to 3rd", avail: "Immediate", lease: "Rolling monthly, no lock-in" } },
    { id: "golf-course-road", name: "Golf Course Road, Gurugram", area: "Golf Course Road, Gurugram", price: 19000, rating: 4.9, reviews: 176, lat: 28.449, lng: 77.086, img: P_BOARD, gallery: [P_BOARD, P_GLASS, P_CLINIC, P_LOUNGE, P_TEAM, P_CAFE], cats: ["coworking", "clinic"], tags: ["Premium location", "Luxury amenities", "Rooftop terrace"], desc1: "Our flagship on Golf Course Road, with large private suites, a rooftop terrace and clinic-ready rooms on the quiet third floor.", desc2: "Suite members get a dedicated account manager, guest passes for clients, and meeting rooms with video conferencing as standard.", amenities: ["Gigabit Wi-Fi, up to 1 Gbps at desk level", "Private suites and boardrooms for 18", "Rooftop terrace and event space", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Clinic suites with patient lounge", "Valet and four-wheeler parking", "Staffed reception, 7 AM to 11 PM"], facts: { floors: "3rd to 8th", avail: "Within 14 days", lease: "3, 6 or 12 month terms" } },
    { id: "koramangala-bengaluru", name: "Koramangala, Bengaluru", area: "80 Feet Road, Koramangala", price: 9800, rating: 4.8, reviews: 154, lat: 12.9358, lng: 77.6245, img: P_TEAM, gallery: [P_TEAM, P_CAFE, P_DESKS, P_STUDIO, P_WINDOWS, P_BOARD], cats: ["coworking", "studio"], tags: ["Startup hub", "Rooftop cafe", "Creator studios"], desc1: "A lively WorkNest on 80 Feet Road surrounded by startups, with hot desks, team suites and small creator studios on the top floor.", desc2: "Members get community demos every Friday, a rooftop cafe for calls, and recording booths by the hour for podcast teams.", amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Recording booths and creator studios", "Rooftop cafe and event deck", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Staffed reception, 8 AM to 10 PM"], facts: { floors: "2nd to 5th", avail: "Immediate", lease: "Rolling monthly, no lock-in" } },
    { id: "bkc-mumbai", name: "Bandra Kurla Complex, Mumbai", area: "Near Metro Station, BKC", price: 17500, rating: 4.8, reviews: 167, lat: 19.0596, lng: 72.8656, img: P_WINDOWS, gallery: [P_WINDOWS, P_BOARD, P_GLASS, P_LOUNGE, P_CLINIC, P_TEAM], cats: ["virtual", "coworking"], tags: ["Business district", "Virtual office ready", "Metro nearby"], desc1: "A polished WorkNest in BKC for finance and consulting teams, with virtual office addresses, meeting suites and quiet cabin floors.", desc2: "The virtual office desk handles registered address, mail scanning and call answering, while members book boardrooms by the hour.", amenities: ["Gigabit Wi-Fi, up to 1 Gbps at desk level", "Virtual office address with mail scanning", "Boardrooms for 6 to 16 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone answering service", "Paid parking in the same complex", "Staffed reception, 8 AM to 10 PM"], facts: { floors: "4th to 7th", avail: "Within 7 days", lease: "Monthly, quarterly or annual" } },
    { id: "hinjewadi-pune", name: "Hinjewadi Phase 2, Pune", area: "Near Infosys Circle, Hinjewadi", price: 7200, rating: 4.7, reviews: 112, lat: 18.5913, lng: 73.7389, img: P_DESKS, gallery: [P_DESKS, P_WINDOWS, P_TEAM, P_CAFE, P_GLASS, P_STUDIO], cats: ["coworking", "studio"], tags: ["IT park", "Team suites", "Flexible plans"], desc1: "A practical WorkNest in Hinjewadi Phase 2 for product and support teams, minutes from the IT park gates and company buses.", desc2: "Team suites come with lockers and whiteboards, and the shared studio corner covers webinars, demos and small shoot days.", amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Team suites for 4 to 25 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Two-wheeler parking included", "Staffed reception, 8 AM to 10 PM"], facts: { floors: "1st to 4th", avail: "Immediate", lease: "Rolling monthly, no lock-in" } }
  ];

  var SIZES = {
    coworking: [["4 to 10 people", "450 to 900 sq.ft.", 1], ["11 to 25 people", "950 to 2,200 sq.ft.", 1.9], ["25 or more people", "2,300+ sq.ft.", 3.4]],
    clinic: [["1 to 2 practitioners", "250 to 450 sq.ft.", 1], ["3 to 6 practitioners", "500 to 900 sq.ft.", 1.8], ["6 or more practitioners", "950+ sq.ft.", 3]],
    studio: [["1 to 3 creators", "300 to 600 sq.ft.", 1], ["4 to 10 creators", "650 to 1,200 sq.ft.", 1.7], ["10 or more creators", "1,250+ sq.ft.", 2.8]],
    virtual: [["1 registered address", "Mail and call handling", 1], ["Address plus credits", "4 meeting rooms / month", 1.6], ["Multi-city addresses", "3 city addresses", 2.6]],
    warehouse: [["1 storage bay", "500 to 1,000 sq.ft.", 1], ["2 to 5 storage bays", "1,100 to 3,000 sq.ft.", 2.2], ["5 or more bays", "3,100+ sq.ft.", 4]]
  };
  var SIZE_TAGS = {
    coworking: ["Best for freelancers", "Best for small teams", "Best for growing companies"],
    clinic: ["Best for solo practice", "Best for group clinics", "Best for care centres"],
    studio: ["Best for solo creators", "Best for production teams", "Best for full floors"],
    virtual: ["Best for founders", "Best for hybrid teams", "Best for multi-city firms"],
    warehouse: ["Best for small brands", "Best for growing commerce", "Best for fulfilment"]
  };
  /* Each sub-workspace has its own three sizes. The factor scales the property's
     base monthly price; the options screen and the booking screen both use it. */
  var SUBTYPE_SIZES = {
    "Conference Room": [["4 to 8 seats", "180–320 sq.ft.", 0.9], ["9 to 14 seats", "350–560 sq.ft.", 1.5], ["15 to 20 seats", "600+ sq.ft.", 2.1]],
    "Meeting Room": [["2 to 4 people", "120–220 sq.ft.", 0.6], ["5 to 8 people", "240–380 sq.ft.", 0.95], ["9 to 12 people", "400+ sq.ft.", 1.3]],
    "Private Cabin": [["1 person", "80–120 sq.ft.", 0.55], ["2 people", "130–180 sq.ft.", 0.75], ["3 to 4 people", "200+ sq.ft.", 1]],
    "Team Suite": [["4 to 10 people", "450–900 sq.ft.", 1], ["11 to 25 people", "950–2,200 sq.ft.", 1.9], ["25+ people", "2,300+ sq.ft.", 3.4]],
    "Hot Desk": [["1 desk", "Shared floor", 0.45], ["2 to 4 desks", "Side-by-side", 0.8], ["5+ desks", "Team block", 1.4]],
    "Dedicated Desk": [["1 desk", "Reserved seat", 0.55], ["2 to 4 desks", "Reserved row", 0.95], ["5+ desks", "Team block", 1.6]],
    "Consultation Room": [["1 practitioner", "120–180 sq.ft.", 0.55], ["2 to 3 practitioners", "200–320 sq.ft.", 0.9], ["4+ practitioners", "350+ sq.ft.", 1.4]],
    "Dental Suite": [["1 chair", "180–260 sq.ft.", 0.8], ["2 to 3 chairs", "300–480 sq.ft.", 1.3], ["4+ chairs", "500+ sq.ft.", 1.9]],
    "Physio Studio": [["1 to 2 bays", "220–350 sq.ft.", 0.7], ["3 to 5 bays", "400–700 sq.ft.", 1.1], ["6+ bays", "750+ sq.ft.", 1.6]],
    "Diagnostic Lab": [["1 bench", "200–300 sq.ft.", 0.8], ["2 to 5 benches", "350–650 sq.ft.", 1.3], ["6+ benches", "700+ sq.ft.", 2]],
    "Day-care Ward": [["1 to 2 beds", "250–400 sq.ft.", 0.8], ["3 to 6 beds", "450–800 sq.ft.", 1.3], ["7+ beds", "850+ sq.ft.", 2]],
    "Recording Studio": [["Solo / duo", "120–200 sq.ft.", 0.7], ["3 to 6 people", "220–350 sq.ft.", 1.1], ["Full band", "400+ sq.ft.", 1.6]],
    "Photo Studio": [["Solo shoot", "300–500 sq.ft.", 0.6], ["Small crew", "550–900 sq.ft.", 1], ["Full production", "950+ sq.ft.", 1.5]],
    "Video Shoot Floor": [["Half floor", "600–1,000 sq.ft.", 0.9], ["Full floor", "1,100–1,800 sq.ft.", 1.4], ["Multi-set floor", "1,900+ sq.ft.", 2]],
    "Creator Pod": [["1 creator", "60–100 sq.ft.", 0.4], ["2 pods", "110–180 sq.ft.", 0.7], ["3+ pods", "200+ sq.ft.", 1]],
    "Edit Suite": [["1 editor", "100–150 sq.ft.", 0.5], ["2 editors", "160–240 sq.ft.", 0.8], ["3+ editors", "250+ sq.ft.", 1.2]],
    "Storage Bay": [["1 bay", "500–1,000 sq.ft.", 0.6], ["2 to 5 bays", "1,100–3,000 sq.ft.", 1.4], ["5+ bays", "3,100+ sq.ft.", 2.6]],
    "Packing & Dispatch": [["1 bench", "250–400 sq.ft.", 0.6], ["2 to 5 benches", "450–900 sq.ft.", 1.2], ["6+ benches", "950+ sq.ft.", 2]],
    "Cold Storage": [["1 cold room", "300–600 sq.ft.", 0.9], ["2 to 3 rooms", "650–1,200 sq.ft.", 1.6], ["4+ rooms", "1,300+ sq.ft.", 2.4]],
    "Fulfilment Centre": [["Small zone", "800–1,500 sq.ft.", 1], ["Mid zone", "1,600–3,000 sq.ft.", 1.8], ["Full centre", "3,100+ sq.ft.", 3.2]],
    "Virtual Office Address": [["1 address", "Mail holding", 0.5], ["Address + extras", "Mail + call handling", 0.8], ["Multi-city", "3 city addresses", 1.3]],
    "Mail Handling": [["Digital mail", "Scanning to inbox", 0.25], ["Mail & courier", "Post, parcels & scans", 0.45], ["Registered address", "Address + mail", 0.8]],
    "GST Registration Address": [["Registration only", "NOC included", 0.5], ["Registration + NOC", "Docs & nameplate", 0.8], ["Registration + filing", "Assisted GST filing", 1.2]],
    "Meeting Credits": [["4 hrs / month", "Meeting rooms", 0.4], ["12 hrs / month", "Meeting + boardroom", 0.8], ["24 hrs / month", "Boardroom priority", 1.3]]
  };
  var CAT_FEATS = {
    coworking: ["High-speed WiFi", "Coffee and tea", "Printing"],
    clinic: ["Patient lounge", "Consultation rooms", "Reception desk"],
    studio: ["Sound treatment", "Gear included", "Daylight floor"],
    virtual: ["Mail handling", "Call answering", "Meeting credits"],
    warehouse: ["Loading dock", "24x7 access", "CCTV security"]
  };
  var CAT_LABELS = { coworking: "Coworking", clinic: "Clinic Spaces", studio: "Studio Spaces", virtual: "Virtual Office", warehouse: "Warehouse" };

  var PASSES = [
    { name: "Hourly Pass", short: "Hourly", factor: 1 / 160, unit: "per hour" },
    { name: "Day Pass", short: "Day", factor: 1 / 22, unit: "per day" },
    { name: "Weekly Pass", short: "Week", factor: 1 / 4.4, unit: "per week" },
    { name: "Monthly Pass", short: "Month", factor: 1, unit: "per month" },
    { name: "Quarterly Pass", short: "Quarter", factor: 2.85, unit: "per quarter" }
  ];
  var PASS_NOTES = [
    "Billed per hour. Pay only for the time you use.",
    "Single-day access with full lounge access.",
    "A full week of access, Monday to Sunday.",
    "Rolling monthly, no lock-in.",
    "One quarter upfront, our best-value pass."
  ];
  var ADDONS = [
    { id: "meeting-hours", name: "Extra meeting room hours", desc: "10 extra hours every month", price: 1499 },
    { id: "parking", name: "Dedicated parking slot", desc: "Covered four-wheeler parking", price: 2500 },
    { id: "coffee", name: "Premium coffee plan", desc: "Specialty coffee and snacks", price: 999 },
    { id: "printing", name: "Printing pack", desc: "500 pages every month", price: 699 },
    { id: "booths", name: "Phone booth priority", desc: "Reserved booth access for calls", price: 799 },
    { id: "guests", name: "Guest passes", desc: "8 guest passes every month", price: 899 },
    { id: "monitors", name: "Monitor and desk setup", desc: "Dual monitors, ergonomic chair", price: 1299 },
    { id: "mail", name: "Mail and courier handling", desc: "Post, parcels and scanning", price: 499 }
  ];
  var ADDON_ICONS = {
    "meeting-hours": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 10h18M5 10v9h14v-9M9 19v-5h6v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 3v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    "parking": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 16 6.5 10h11L19 16M4 16h16M5.5 16v4M18.5 16v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.5" cy="20" r=".6" fill="currentColor"/><circle cx="16.5" cy="20" r=".6" fill="currentColor"/></svg>',
    "coffee": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M7 3v3M11 3v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    "printing": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 8V3h10v5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="4" y="8" width="16" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M7 13h10v8H7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    "booths": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.8"/><path d="M12 18h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    "guests": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 5.5a3.2 3.2 0 0 1 0 6M17.5 14.7c1.7.6 2.7 2 3 4.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    "monitors": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="4" width="13" height="9" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="15.5" y="4" width="6" height="9" rx="1.5" stroke="currentColor" stroke-width="1.8"/><path d="M9 16.5h2M10 13v3.5M19 16.5v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    "mail": '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="m3 7 9 6 9-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var DURATION_FACTORS = { 1: 1, 3: 2.85, 6: 5.4, 12: 10.2 };
  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FEAT_CHECK = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var AMENITY_ICON = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PIN_SVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.6" stroke="currentColor" stroke-width="1.8"/></svg>';
  var ARROW_NE = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARROW_R = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SHIELD = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2 2 4-4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SNOW = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2v20M4 6l16 12M20 6L4 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ICON_VIDEO = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="6" width="13" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="m15 10 7-3v10l-7-3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var ICON_BULB = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18h6M10 21h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.6 1 1.2 1 2h6c0-.8.3-1.4 1-2A6 6 0 0 0 12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var ICON_WIFI = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10a11 11 0 0 1 16 0M7 13.5a6.5 6.5 0 0 1 10 0M10 17a2.5 2.5 0 0 1 4 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor"/></svg>';
  var ICON_HANGER = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4.5a2 2 0 1 1 2 2c-.7.3-1 .8-1 1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 9 3.5 19h17L12 9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var ICON_BAG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M12 10v6M9 13h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ICON_CAR = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 16 5.5 9.5A2 2 0 0 1 7.5 8h9a2 2 0 0 1 2 1.5L20 16M3 16h18M7 16v3M17 16v3M8 19h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_AWARD = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="9" r="5" stroke="currentColor" stroke-width="1.8"/><path d="m9 13.5-1.5 7L12 18l4.5 2.5L15 13.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var BIG_AMENITIES = {
    warehouse: [[ICON_SHIELD, "24/7 Security"], [ICON_SNOW, "Climate Ctrl"], [ICON_VIDEO, "CCTV"]],
    studio: [[ICON_BULB, "Lighting"], [ICON_WIFI, "WiFi"], [ICON_HANGER, "Makeup"]],
    clinic: [[ICON_BAG, "Equipment"], [ICON_WIFI, "High Speed"], [ICON_CAR, "Parking"]]
  };
  var FEAT_CHIPS = {
    coworking: [[ICON_WIFI, "WiFi"], [ICON_SNOW, "AC"]],
    clinic: [[ICON_WIFI, "WiFi"], [ICON_SNOW, "AC"]],
    studio: [[ICON_BULB, "Lighting"], [ICON_WIFI, "WiFi"]],
    warehouse: [[ICON_SHIELD, "24/7 Security"], [ICON_VIDEO, "CCTV"]],
    virtual: [[ICON_WIFI, "WiFi"], [ICON_SNOW, "AC"]]
  };

  /* ---------- storage (shared keys with the website) ---------- */
  function getUser() { try { return JSON.parse(localStorage.getItem("worknest_user") || "null"); } catch (e) { return null; } }
  function setUser(u) { try { localStorage.setItem("worknest_user", JSON.stringify(u)); } catch (e) { /* storage unavailable */ } }
  function getBookings() {
    try { var a = JSON.parse(localStorage.getItem("worknest_bookings") || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function saveBooking(b) {
    var all = getBookings();
    all.unshift(b);
    try { localStorage.setItem("worknest_bookings", JSON.stringify(all)); } catch (e) { /* storage unavailable */ }
  }
  function updateBooking(ref, patch) {
    var all = getBookings().map(function (b) {
      if (b.ref !== ref) return b;
      var next = {};
      for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) next[k] = b[k];
      for (var p in patch) if (Object.prototype.hasOwnProperty.call(patch, p)) next[p] = patch[p];
      return next;
    });
    try { localStorage.setItem("worknest_bookings", JSON.stringify(all)); } catch (e) { /* storage unavailable */ }
  }
  function bookingPhase(b) {
    if (!b) return "upcoming";
    if (b.status === "cancelled" || b.cancelledAt) return "cancelled";
    var start = b.dateISO ? new Date(b.dateISO + "T00:00:00") : null;
    if (!start || isNaN(start.getTime())) return "upcoming";
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var months = parseInt(b.duration, 10) || 1;
    var end = new Date(start.getTime());
    end.setMonth(end.getMonth() + months);
    if (start > today) return "upcoming";
    if (today >= end) return "past";
    return "active";
  }
  function bookingStatusMeta(b) {
    var phase = bookingPhase(b);
    if (phase === "cancelled") return { phase: phase, label: "Cancelled", cls: "cancelled" };
    if (phase === "past") return { phase: phase, label: "Completed", cls: "completed" };
    if (phase === "active") return { phase: phase, label: "Active", cls: "active" };
    return { phase: phase, label: "Confirmed", cls: "confirmed" };
  }
  function bookingTypeLabel(b) {
    if (b.type && (!b.variant || b.type !== b.variant)) return b.type;
    return CAT_LABELS[b.category] || "Workspace";
  }
  function bookingSizeLabel(b) {
    return b.variant || b.size || b.type || "—";
  }

  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3400);
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-toast]") : null;
    if (t) toast(t.dataset.toast);
  });

  /* ---------- navigation (bubble tab bar) ---------- */
  var BUBBLE_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 11 12 3l9 8M5 10v10h14V10" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bookings: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    profile: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'
  };
  function updateTabBubble(tabName) {
    var bubble = $("#tabBubble");
    if (!bubble) return;
    var key = tabName === "category" ? "home" : tabName;
    if (!BUBBLE_ICONS[key]) { bubble.classList.add("hide"); return; }
    var tab = document.querySelector('.app-tab[data-nav="' + key + '"]');
    if (!tab) { bubble.classList.add("hide"); return; }
    if (bubble.innerHTML !== BUBBLE_ICONS[key]) bubble.innerHTML = BUBBLE_ICONS[key];
    bubble.classList.remove("hide");
    bubble.style.left = (tab.offsetLeft + tab.offsetWidth / 2) + "px";
  }
  var shell = $(".app-shell");
  /* The shell is a scroll container on desktop (overflow:hidden). scrollIntoView
     and scroll-chaining can scroll IT, dragging the status bar off-screen and
     floating the absolute detail/booking bars up by the same amount. Keep it locked at 0. */
  shell.addEventListener("scroll", function () { if (shell.scrollTop) shell.scrollTop = 0; }, { passive: true });
  var homeVisible = true;
  function showView(name) {
    $$(".app-view").forEach(function (v) { v.hidden = v.dataset.view !== name; });
    var tabName = name === "category" ? "home" : (name === "detail" || name === "confirm" || name === "booking" || name === "booking-detail" ? "" : name);
    $$(".app-tab").forEach(function (t) { t.classList.toggle("active", t.dataset.nav === tabName); });
    updateTabBubble(tabName);
    shell.classList.toggle("no-tabbar", name === "detail" || name === "confirm" || name === "booking" || name === "options");
    shell.classList.toggle("detail-active", name === "detail");
    shell.classList.toggle("booking-bar-active", name === "booking" && !$("#bookingStep2").hidden);
    $("#nearbyBtn").classList.toggle("active", name === "nearby");
    homeVisible = name === "home";
    var mainEl = $(".app-main");
    if (mainEl) mainEl.scrollTop = 0;
    shell.scrollTop = 0;
    window.scrollTo({ top: 0 });
    if (name === "nearby") {
      initNearbyMap();
      if (nearbyMap) setTimeout(function () { nearbyMap.invalidateSize(); }, 60);
    }
  }
  $$("[data-nav]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.dataset.nav;
      if (target === "spaces") {
        showView("home");
        setTimeout(function () { scrollElIntoMain($("#nearby"), "auto"); }, 60);
      } else {
        showView(target);
        if (target === "bookings") renderBookings();
        if (target === "profile") renderProfile();
      }
    });
  });
  $("#bellBtn").addEventListener("click", function () { toast("No new notifications."); });

  /* ---------- home header ---------- */
  /* Scroll an element into view WITHOUT scrollIntoView: that scrolls every
     scrollable ancestor, including .app-shell on desktop, which floats the
     pinned bottom bars. Scroll only .app-main (desktop) or the window (mobile). */
  function scrollElIntoMain(el, behavior) {
    if (!el) return;
    var mainEl = $(".app-main");
    if (mainEl && getComputedStyle(mainEl).overflowY !== "visible") {
      var mainRect = mainEl.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      mainEl.scrollTo({ top: Math.max(0, mainEl.scrollTop + (r.top - mainRect.top)), behavior: behavior || "smooth" });
    } else {
      el.scrollIntoView({ behavior: behavior || "smooth", block: "start" });
    }
  }
  function scrollToId(id) { scrollElIntoMain(document.getElementById(id)); }
  $$("[data-scrollto]").forEach(function (b) {
    b.addEventListener("click", function () { scrollToId(b.dataset.scrollto); });
  });
  $("#homeCity").addEventListener("change", function () {
    selectedCity = this.value;
    toast("Showing WorkNest spaces near " + this.value + ".");
    renderNearbyList();
    if (nearbyMap) { refreshMapMarkers(); flyToCity(true); }
  });
  $("#nearbyBtn").addEventListener("click", function () {
    showView("nearby");
  });

  /* ---------- nearby map (Leaflet + OpenStreetMap) ---------- */
  var nearbyMap = null, mapLayer = null, mapMarkers = {}, mapFilter = "all", mapInitTried = false;
  var CITY_COORDS = {
    "New Delhi": [28.6139, 77.2090],
    "Gurugram": [28.4595, 77.0266],
    "Hyderabad": [17.3850, 78.4867],
    "Bengaluru": [12.9716, 77.5946],
    "Mumbai": [19.0760, 72.8777],
    "Pune": [18.5204, 73.8567]
  };
  var selectedCity = $("#homeCity").value || "New Delhi";
  function cityCenter() { return CITY_COORDS[selectedCity] || CITY_COORDS["New Delhi"]; }
  function distFromCityKm(sp) { var c = cityCenter(); return haversineKm(c[0], c[1], sp.lat, sp.lng); }
  function distLabel(km) { return km < 1 ? "Under 1 km away" : (km < 10 ? km.toFixed(1) : String(Math.round(km))) + " km away"; }
  function flyToCity(animate) {
    if (!nearbyMap) return;
    var c = cityCenter();
    if (animate && nearbyMap.flyTo) nearbyMap.flyTo(c, 11, { duration: 0.8 });
    else nearbyMap.setView(c, 11);
  }
  function mapDayPrice(sp) { return Math.max(10, Math.round(sp.price / 22 / 10) * 10); }
  function mapIcon(sp, active) {
    return L.divIcon({
      className: "",
      html: '<div class="map-price-marker' + (active ? " active" : "") + '">' + fmt(mapDayPrice(sp)) + "</div>",
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
  }
  function mapPopupHtml(sp) {
    var cat = CAT_LABELS[sp.cats[0]] || "Workspace";
    return '<div class="map-popup"><img src="' + img(sp.img, 500) + '" alt="" /><div class="map-popup-body">'
      + "<h3>" + sp.name + "</h3>"
      + '<div class="mp-meta"><span class="mp-loc">' + cat + '</span><span><span class="star">★</span> ' + sp.rating.toFixed(1) + " (" + sp.reviews + ")</span></div>"
      + '<p class="mp-loc">' + sp.area + " · " + distLabel(distFromCityKm(sp)) + "</p>"
      + '<div class="mp-meta"><span class="mp-price">' + fmt(mapDayPrice(sp)) + "<small>/day</small></span><span class=\"mp-loc\">From " + fmt(sp.price) + "/mo</span></div>"
      + '<button type="button" class="btn btn-darkpine btn-sm" data-mapdetail="' + sp.id + '">View details</button>'
      + "</div></div>";
  }
  function mapSpaceMatches(sp) { return mapFilter === "all" || sp.cats.indexOf(mapFilter) > -1; }
  function refreshMapMarkers() {
    if (!nearbyMap || !mapLayer || typeof L === "undefined") return;
    mapLayer.clearLayers();
    mapMarkers = {};
    SPACES.filter(mapSpaceMatches).forEach(function (sp) {
      var marker = L.marker([sp.lat, sp.lng], { icon: mapIcon(sp, false), title: sp.name })
        .bindPopup(mapPopupHtml(sp), { maxWidth: 260, closeButton: true });
      marker.__sp = sp;
      marker.on("popupopen", function () {
        Object.keys(mapMarkers).forEach(function (k) { mapMarkers[k].setIcon(mapIcon(mapMarkers[k].__sp, false)); });
        marker.setIcon(mapIcon(sp, true));
      });
      marker.on("popupclose", function () { marker.setIcon(mapIcon(sp, false)); });
      mapMarkers[sp.id] = marker;
      mapLayer.addLayer(marker);
    });
  }
  function renderNearbyList() {
    var list = SPACES.filter(mapSpaceMatches).sort(function (a, b) { return distFromCityKm(a) - distFromCityKm(b); });
    $("#nearbySub").textContent = "Nearest first from " + selectedCity + " — tap a price pin to preview a workspace";
    $("#mapCount").textContent = list.length + (list.length === 1 ? " space" : " spaces");
    $("#nearbyList").innerHTML = list.map(function (sp) {
      return '<button type="button" class="map-card" data-mapcard="' + sp.id + '"><img src="' + img(sp.img, 500) + '" alt="" /><span class="map-card-body"><h3>' + sp.name + "</h3><p>" + sp.area + " · " + distLabel(distFromCityKm(sp)) + '</p><span class="mp-row"><span><span class="star">★</span> ' + sp.rating.toFixed(1) + '</span><span class="mp-price">' + fmt(mapDayPrice(sp)) + "<small>/day</small></span></span></span></button>";
    }).join("");
  }
  function focusMapSpace(id) {
    var sp = SPACES.find(function (x) { return x.id === id; });
    if (!sp) return;
    if (nearbyMap && mapMarkers[id]) {
      nearbyMap.flyTo([sp.lat, sp.lng], Math.max(nearbyMap.getZoom(), 12), { duration: 0.8 });
      setTimeout(function () { if (mapMarkers[id]) mapMarkers[id].openPopup(); }, 850);
    } else {
      openDetail(sp.id, { cat: sp.cats[0] });
    }
  }
  function initNearbyMap() {
    if (mapInitTried) return;
    mapInitTried = true;
    renderNearbyList();
    if (typeof L === "undefined") { $("#mapFallback").hidden = false; return; }
    nearbyMap = L.map("nearbyMap", { zoomControl: true }).setView(cityCenter(), 11);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(nearbyMap);
    if (typeof L.markerClusterGroup === "function") {
      mapLayer = L.markerClusterGroup({
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        iconCreateFunction: function (cluster) {
          return L.divIcon({ className: "map-cluster", html: "<span>" + cluster.getChildCount() + "</span>", iconSize: [42, 42] });
        }
      });
    } else {
      mapLayer = L.layerGroup();
    }
    nearbyMap.addLayer(mapLayer);
    refreshMapMarkers();
  }
  $("#mapFilterRow").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-mapfilter]") : null;
    if (!b) return;
    mapFilter = b.dataset.mapfilter;
    $$("#mapFilterRow [data-mapfilter]").forEach(function (x) { x.classList.toggle("active", x === b); });
    renderNearbyList();
    refreshMapMarkers();
  });
  $("#nearbyList").addEventListener("click", function (e) {
    var card = e.target.closest ? e.target.closest("[data-mapcard]") : null;
    if (card) focusMapSpace(card.dataset.mapcard);
  });
  $("#mapRecenter").addEventListener("click", function () {
    if (nearbyMap) nearbyMap.closePopup();
    flyToCity(true);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-mapdetail]") : null;
    if (!b) return;
    var sp = SPACES.find(function (x) { return x.id === b.dataset.mapdetail; });
    if (sp) openDetail(sp.id, { cat: sp.cats[0] });
  });

  /* ---------- search (modal, same widget logic as the website) ---------- */
  var TAB_SPACES = {
    coworking: ["Private Cabin", "Dedicated Desk", "Hot Desk", "Meeting Room", "Team Suite"],
    clinic: ["Consultation Room", "Dental Suite", "Physio Studio", "Diagnostic Lab", "Day-care Ward"],
    studio: ["Recording Studio", "Photo Studio", "Video Shoot Floor", "Creator Pod", "Edit Suite"],
    virtual: ["Virtual Office, Delhi", "Virtual Office, Gurugram", "Mail Handling", "GST Registration Address"],
    warehouse: ["Storage Bay", "Packing & Dispatch", "Cold Storage", "Fulfilment Centre"]
  };
  var spaceTypeEl = $("#spaceType");
  var destinationEl = $("#destination");
  function setTab(tab) {
    $$(".search-tab").forEach(function (b) {
      var on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    if (TAB_SPACES[tab]) spaceTypeEl.innerHTML = TAB_SPACES[tab].map(function (s) { return "<option>" + s + "</option>"; }).join("");
  }
  $$(".search-tab").forEach(function (b) { b.addEventListener("click", function () { setTab(b.dataset.tab); }); });
  function openSearch(presetTab) {
    if (presetTab && TAB_SPACES[presetTab]) setTab(presetTab);
    openModal($("#searchModal"));
    setTimeout(function () { spaceTypeEl.focus(); }, 80);
  }
  $("#headerSearchBtn").addEventListener("click", function () { openSearch(); });
  $("#bookSpaceBtn").addEventListener("click", function () { openSearch(); });
  $$("[data-offer-search]").forEach(function (b) {
    b.addEventListener("click", function () { openSearch(b.dataset.offerSearch); });
  });
  $$("[data-offer-space]").forEach(function (b) {
    b.addEventListener("click", function () { openDetail(b.dataset.offerSpace, {}); });
  });
  $$("[data-viewall]").forEach(function (b) {
    b.addEventListener("click", function () { openSearch(b.dataset.viewall); });
  });
  $$("[data-city]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      Array.prototype.forEach.call(destinationEl.options, function (o) {
        if (o.text.toLowerCase().indexOf(chip.dataset.city.toLowerCase()) > -1) destinationEl.value = o.value || o.text;
      });
      toast("Showing WorkNest spaces in " + chip.dataset.city + " — hit Search to explore.");
    });
  });
  var CITY_SPACE_IDS = {
    delhi: "connaught-place", hyderabad: "hitec-city", gurugram: "sohna-road", gurgaon: "sohna-road",
    bengaluru: "koramangala-bengaluru", mumbai: "bkc-mumbai", pune: "hinjewadi-pune"
  };
  $("#searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var activeTabEl = $(".search-tab.active");
    var activeTab = activeTabEl ? activeTabEl.dataset.tab : "coworking";
    var city = destinationEl.value;
    var cityKey = Object.keys(CITY_SPACE_IDS).find(function (k) { return city.toLowerCase().indexOf(k) > -1; });
    var spaceId = CITY_SPACE_IDS[cityKey] || "sohna-road";
    if (cityKey === "gurugram" || cityKey === "gurgaon") {
      if (/team suite|private cabin/i.test(spaceTypeEl.value)) spaceId = "golf-course-road";
    }
    closeModal($("#searchModal"));
    openDetail(spaceId, {
      cat: activeTab,
      passName: $("#passType").value,
      fromSearch: true,
      searchCtx: { space: spaceTypeEl.value, city: city, pass: $("#passType").value }
    });
  });

    /* ---------- home: hero search ---------- */
  var heroSearchBtn = $("#heroSearchBtn");
  if (heroSearchBtn) heroSearchBtn.addEventListener("click", function () { openSearch(); });

  /* ---------- home: space-type carousel dots ---------- */
  var bentoTrack = $("#bentoTrack"), bentoDotsWrap = $("#bentoDots");
  if (bentoTrack && bentoDotsWrap) {
    var bentoCards = $$(".space-type-card", bentoTrack);
    bentoCards.forEach(function (_, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "bento-dot" + (i === 0 ? " active" : "");
      d.setAttribute("aria-label", "Go to space type " + (i + 1));
      d.addEventListener("click", function () {
        var step = bentoCards[0].offsetWidth + (parseFloat(getComputedStyle(bentoTrack).gap) || 14);
        bentoTrack.scrollTo({ left: i * step, behavior: "smooth" });
      });
      bentoDotsWrap.appendChild(d);
    });
    bentoTrack.addEventListener("scroll", function () {
      var step = bentoCards[0].offsetWidth + (parseFloat(getComputedStyle(bentoTrack).gap) || 14);
      var idx = Math.min(bentoCards.length - 1, Math.round(bentoTrack.scrollLeft / step));
      $$(".bento-dot", bentoDotsWrap).forEach(function (dt, i) { dt.classList.toggle("active", i === idx); });
    }, { passive: true });
  }

/* ---------- home: quick actions + workspace categories ---------- */
  $$("[data-quick]").forEach(function (b) {
    b.addEventListener("click", function () {
      var q = b.dataset.quick;
      if (q === "new") openSearch();
      else if (q === "passes") { showView("bookings"); renderBookings(); }
      else if (q === "invoices") {
        var all = getBookings();
        if (all.length) openInvoice(all[0]);
        else { toast("No invoices yet — your first invoice appears after you book a space."); showView("bookings"); renderBookings(); }
      } else if (q === "support") openCallback();
    });
  });
  $$("[data-bookcat]").forEach(function (b) {
    b.addEventListener("click", function () { openCategory(b.dataset.bookcat); });
  });

    /* ---------- home: spaces list (filterable) + gallery strip ---------- */
  function dayPrice(sp) { return Math.max(10, Math.round(sp.price / 22 / 10) * 10); }
  function spaceById(id) { return SPACES.find(function (s) { return s.id === id; }); }
  function bindSpaceCards(scope) {
    $$("[data-space-id]", scope || document).forEach(function (card) {
      card.addEventListener("click", function () {
        openDetail(card.dataset.spaceId, { cat: card.dataset.cat || undefined });
      });
    });
  }
  function bindHomeSpaceCards(scope) {
    $$(".home-space-card", scope || document).forEach(function (card) {
      card.addEventListener("click", function () {
        openCategory(card.dataset.cat || "coworking", { sourceSpaceId: card.dataset.spaceId });
      });
    });
  }
  var HOME_PICKS = {
    coworking: ["sohna-road", "connaught-place", "golf-course-road", "koramangala-bengaluru", "bkc-mumbai"],
    clinic: ["golf-course-road", "bkc-mumbai", "connaught-place"],
    studio: ["hitec-city", "koramangala-bengaluru", "hinjewadi-pune"],
    warehouse: ["hinjewadi-pune", "koramangala-bengaluru", "sohna-road"],
    virtual: ["connaught-place", "bkc-mumbai", "sohna-road"],
    all: ["golf-course-road", "connaught-place", "koramangala-bengaluru", "sohna-road", "hitec-city"]
  };
  var HOME_PHOTO = {
    "hinjewadi-pune:warehouse": P_WAREHOUSE,
    "hitec-city:studio": P_STUDIO,
    "golf-course-road:clinic": P_CLINIC,
    "golf-course-road:all": P_CLINIC
  };
  var homeFilter = "coworking";
  function renderHomeSpaces(cat) {
    homeFilter = cat;
    $$(".home-filter").forEach(function (b) { b.classList.toggle("active", b.dataset.homefilter === cat); });
    var ids = HOME_PICKS[cat] || HOME_PICKS.coworking;
    $("#homeSpaceList").innerHTML = ids.map(function (id) {
      var sp = spaceById(id);
      var photo = HOME_PHOTO[id + ":" + cat] || sp.img;
      var catKey = cat === "all" ? (sp.cats.filter(function (c) {
        return (HOME_PICKS[c] || []).indexOf(sp.id) > -1;
      })[0] || sp.cats[0]) : cat;
      var catLabel = CAT_LABELS[catKey] || "Coworking";
      var subtypeNames = (SUBTYPES[catKey] || []).map(function (s) { return s[0]; });
      var shownTags = subtypeNames.slice(0, 3);
      var extraTags = subtypeNames.slice(3);
      var tagHtml = shownTags.map(function (t) { return `<span class="hsc-subtag">${t}</span>`; }).join("");
      if (extraTags.length) tagHtml += `<span class="hsc-subtag hsc-subtag-more" title="${extraTags.join(", ")}">+${extraTags.length}</span>`;
      return `<button type="button" class="home-space-card" data-space-id="${sp.id}" data-cat="${catKey}" aria-label="View ${sp.name}">
        <img src="${img(photo, 500)}" alt="" />
        <span class="hsc-body">
          <span class="hsc-top"><span class="hsc-cat">${catLabel}</span><span class="hsc-rate"><span class="star">★</span> ${sp.rating.toFixed(1)}</span></span>
          <span class="hsc-name">${sp.name}</span>
          <span class="hsc-loc">${PIN_SVG}${sp.area}</span>
          <span class="hsc-subtags" aria-label="Workspace types offered: ${subtypeNames.join(", ")}">${tagHtml}</span>
          <span class="hsc-foot"><span class="hsc-price">${fmt(dayPrice(sp))}<small>/day</small></span><span class="hsc-mo">${fmt(sp.price)}/month</span></span>
        </span>
      </button>`;
    }).join("");
    bindHomeSpaceCards($("#homeSpaceList"));
  }
  function setHomeFilter(cat) { renderHomeSpaces(cat); }
  $$(".home-filter").forEach(function (b) {
    b.addEventListener("click", function () { renderHomeSpaces(b.dataset.homefilter); });
  });
  bindSpaceCards($("#galleryStrip"));

/* ---------- home: Up Next (next confirmed booking) ---------- */
  function upNextLabel(iso) {
    var d = new Date(iso + "T00:00:00");
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var diff = Math.round((d - today) / 86400000);
    var label = diff <= 0 ? "Today" : diff === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "short" });
    return { label: label.toUpperCase(), day: d.getDate() };
  }
  function renderUpNext() {
    var wrap = $("#upNextWrap");
    if (!wrap) return;
    var bookings = getBookings().filter(function (b) {
      var phase = bookingPhase(b);
      return phase === "upcoming" || phase === "active";
    }).sort(function (a, b) {
      return String(a.dateISO || a.bookedAt || "").localeCompare(String(b.dateISO || b.bookedAt || ""));
    });
    if (!bookings.length) {
      wrap.innerHTML = `<div class="upnext-card">
        <div class="upnext-top">
          <span class="upnext-date"><span class="ud-label">No plan</span><span class="ud-day">—</span><span class="ud-time">yet</span></span>
          <span class="upnext-main">
            <span class="upnext-confirmed">${ICON_AWARD}Get started</span>
            <span class="upnext-title">No upcoming bookings yet</span>
            <span class="upnext-loc">${PIN_SVG}Book a space and it will show up here</span>
          </span>
        </div>
        <div class="upnext-btns">
          <button type="button" class="upnext-nav" id="upNextBrowse">Browse spaces</button>
          <button type="button" class="upnext-details" id="upNextMine">My Bookings</button>
        </div>
      </div>`;
      var bb = $("#upNextBrowse"), mb = $("#upNextMine");
      if (bb) bb.addEventListener("click", function () { scrollToId("homeSpaces"); });
      if (mb) mb.addEventListener("click", function () { showView("bookings"); renderBookings(); });
      return;
    }
    wrap.innerHTML = `<div class="upnext-track" id="upNextTrack">${bookings.map(function (b) {
      var phase = bookingPhase(b);
      var info = upNextLabel(b.dateISO || new Date().toISOString().slice(0, 10));
      var timeShort = String(b.time || "").replace(":00 ", " ");
      return `<div class="upnext-card">
        <div class="upnext-top">
          <span class="upnext-date"><span class="ud-label">${info.label}</span><span class="ud-day">${info.day}</span><span class="ud-time">${timeShort}</span></span>
          <span class="upnext-main">
            <span class="upnext-confirmed">${CHECK_SVG}${phase === "active" ? "Active" : "Confirmed"}</span>
            <span class="upnext-title">${bookingTypeLabel(b)} · ${b.pass}</span>
            <span class="upnext-loc">${PIN_SVG}${b.spaceName} · ${b.ref}</span>
          </span>
        </div>
        <div class="upnext-btns">
          <a class="upnext-nav" href="https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l9 9-9 9-9-9 9-9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" stroke="currentColor" stroke-width="1.8"/></svg>Navigate</a>
          <button type="button" class="upnext-details" data-bkdetails-upnext="${b.ref}">Details</button>
        </div>
      </div>`;
    }).join("")}</div>
    <div class="upnext-dots" id="upNextDots"></div>`;
    var track = $("#upNextTrack"), dotsWrap = $("#upNextDots");
    bookings.forEach(function (_, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "upnext-dot" + (i === 0 ? " active" : "");
      d.setAttribute("aria-label", "Show booking " + (i + 1));
      d.addEventListener("click", function () {
        var w = track.querySelector(".upnext-card").offsetWidth + 14;
        track.scrollTo({ left: i * w, behavior: "smooth" });
      });
      dotsWrap.appendChild(d);
    });
    track.addEventListener("scroll", function () {
      var card = track.querySelector(".upnext-card");
      var w = card ? card.offsetWidth + 14 : 300;
      var idx = Math.min(bookings.length - 1, Math.round(track.scrollLeft / w));
      $$(".upnext-dot", dotsWrap).forEach(function (dt, i) { dt.classList.toggle("active", i === idx); });
    }, { passive: true });
  }

  /* ---------- FAQ (website data + accordion) ---------- */
  var FAQ = {
    general: [
      ["What are the operating hours for WorkNest spaces?", "Most of our primary locations in Delhi NCR and Hyderabad are accessible 24×7 for dedicated desk and private office members. Daily pass holders can access the space between 8:00 AM and 8:00 PM, Monday through Saturday."],
      ["Can I use multiple locations with a single membership?", "Yes. Every WorkNest membership is network-wide — your pass works at 40+ locations. Check in at any front desk and our app tracks your usage across cities automatically."],
      ["How fast is the internet connection?", "All WorkNest floors run redundant gigabit fibre with enterprise Wi-Fi 6. Typical speeds are 300–900 Mbps at desk level, backed by UPS and generator support for zero downtime."],
      ["Are there any hidden costs?", "No. The price you see covers your desk or cabin, high-speed internet, meeting-room credits, coffee and printing allowance. Guest passes, parking and extra printing are listed upfront — never surprises."]
    ],
    membership: [
      ["What's the difference between a day pass and a monthly plan?", "A day pass is a single-day hot desk with full lounge access. Monthly plans unlock a dedicated desk or private cabin, 24×7 access, mail handling, and monthly meeting-room credits."],
      ["Can I freeze or pause my membership?", "Absolutely. Monthly and quarterly members can freeze their plan for up to 30 days a year — perfect for travel breaks. Your cabin stays reserved while you're away."],
      ["Do you offer team or startup discounts?", "Yes — teams of 5+ get tiered discounts, and early-stage startups get an additional 15% for their first 6 months. Request a callback and we'll build a custom quote."],
      ["How do I cancel? Any lock-in?", "Co-working plans are rolling monthly with no lock-in and a 15-day exit clause. Private suites come with flexible 3, 6 or 12-month terms you choose upfront."]
    ],
    booking: [
      ["How do I book a tour before joining?", "Use the search above or hit “Get a Callback”. We'll schedule a guided tour within 24 hours, and the first trial day is completely free."],
      ["How early should I book a desk or meeting room?", "Hot desks are first-come, first-served on the day. Meeting rooms and studios can be booked up to 14 days in advance through the member app."],
      ["Can I reschedule or cancel a booking?", "Yes — reschedule or cancel free of charge up to 4 hours before your slot. Credits are refunded to your wallet instantly."],
      ["Do you provide GST invoices for expense claims?", "Every payment generates a GST invoice automatically, and finance teams can download monthly consolidated statements from the dashboard."]
    ],
    support: [
      ["How do I reach support if something breaks?", "Ping the in-app chat or call your location's front desk — support runs 7 AM to 10 PM. After hours, an on-call engineer handles urgent network issues for 24×7 members."],
      ["Is parking available at WorkNest locations?", "Most locations include two-wheeler parking, and select centres (Golf Course Road, HITEC City) offer four-wheeler passes at a discounted monthly rate."],
      ["Can I bring guests to my workspace?", "Monthly members get 4 guest passes a month. Guests check in at reception and enjoy full lounge access with you — great for client meetings."],
      ["What IT support do I get as a member?", "Dedicated-desk and cabin members get complimentary setup help, VPN guidance and priority printer/network support from our on-site tech team."]
    ]
  };
  function renderFaq(cat) {
    var faqList = $("#faqList");
    faqList.innerHTML = FAQ[cat].map(function (qa, i) {
      return `<div class="faq-item${i === 0 ? " open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0}"><span>${qa[0]}</span><span class="faq-icon">+</span></button>
        <div class="faq-a"><p>${qa[1]}</p></div>
      </div>`;
    }).join("");
    $$(".faq-item", faqList).forEach(function (item) {
      var answer = $(".faq-a", item);
      if (item.classList.contains("open")) answer.style.maxHeight = answer.scrollHeight + "px";
      $(".faq-q", item).addEventListener("click", function () {
        var wasOpen = item.classList.contains("open");
        $$(".faq-item", faqList).forEach(function (it) {
          it.classList.remove("open");
          $(".faq-a", it).style.maxHeight = "0px";
          $(".faq-q", it).setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + "px";
          $(".faq-q", item).setAttribute("aria-expanded", "true");
        }
      });
    });
  }
  $$(".faq-cat").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$(".faq-cat").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderFaq(btn.dataset.cat);
    });
  });

  /* Testimonials slider removed: marketing sections are not part of the app. */
  /* ---------- modals (search, callback + testimonial) ---------- */
  function openModal(m) { m.hidden = false; document.body.style.overflow = "hidden"; }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ""; }
  function openCallback() {
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
    openModal($("#callbackModal"));
    setTimeout(function () { $("#cbName").focus(); }, 60);
  }
  $$("[data-open-callback]").forEach(function (b) {
    b.addEventListener("click", openCallback);
  });
  $$(".modal-backdrop").forEach(function (m) {
    m.addEventListener("click", function (e) { if (e.target === m) closeModal(m); });
    $$("[data-close]", m).forEach(function (b) { b.addEventListener("click", function () { closeModal(m); }); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".modal-backdrop").forEach(function (m) { if (!m.hidden) closeModal(m); });
  });
  /* Testimonial modal removed with the testimonials section. */
  $("#callbackForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#cbName").value.trim();
    var phone = $("#cbPhone").value.replace(/\D/g, "");
    var err = $("#cbError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#cbName").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#cbPhone").focus(); return; }
    err.textContent = "";
    $("#callbackFormWrap").hidden = true;
    $("#callbackSuccess").hidden = false;
    $("#callbackSuccessText").textContent = "Thanks, " + name.split(" ")[0] + "! Our space expert will call " + phone.slice(-10) + " within 30 minutes about " + $("#cbInterest").value.toLowerCase() + ".";
    toast("Callback requested — see you soon!");
  });
  /* Subscribe form removed from the footer (see index.html). */

  /* ---------- individual category screens ---------- */
  var CATEGORY_SCREENS = {
    coworking: { title: "Co-working", sub: "Desks, cabins & suites for teams of every size.", img: P_DESKS, active: "8 active" },
    clinic: { title: "Clinic", sub: "Ready-to-practice suites & consultation rooms.", img: P_CLINIC, active: "12 active" },
    studio: { title: "Studio", sub: "Sound-treated studios for recording, shoots & creators.", img: P_STUDIO, active: "5 active" },
    warehouse: { title: "Warehouse", sub: "Storage, packing & fulfilment space that scales with you.", img: P_WAREHOUSE, active: "4 active" },
    virtual: { title: "Virtual Office", sub: "A prestigious address with mail & call handling — work from anywhere.", img: P_GLASS, solid: true, active: "6 active" }
  };
  var curCatScreen = "coworking";
  var curSourceSpaceId = null;
  var curOptionsSubtype = null, curOptionsCat = "coworking";
  var optionsScrollTop = 0, categoryScrollTop = 0;
  function openCategory(cat, opts) {
    opts = opts || {};
    var c = CATEGORY_SCREENS[cat];
    if (!c) return;
    curCatScreen = cat;
    curOptionsSubtype = null;
    $("#catTitle").textContent = c.title;
    $("#catSub").textContent = c.sub;
    $$(".cat-switch").forEach(function (b) { b.classList.toggle("active", b.dataset.catswitch === cat); });
    var ids = HOME_PICKS[cat] || HOME_PICKS.coworking;
    var spaces = ids.map(spaceById);
    $("#catActivePill").textContent = spaces.length + " locations";
    var minDay = spaces.reduce(function (m, sp) { return Math.min(m, dayPrice(sp)); }, Infinity);
    var avg = spaces.reduce(function (s, sp) { return s + sp.rating; }, 0) / spaces.length;
    $("#catStats").innerHTML = [
      [String(spaces.length), "Spaces"],
      [fmt(minDay), "Starting /day"],
      [avg.toFixed(1) + "★", "Average rating"]
    ].map(function (s) { return "<span><strong>" + s[0] + "</strong>" + s[1] + "</span>"; }).join("");
    curSourceSpaceId = opts.sourceSpaceId || null;
    var sourceSp = curSourceSpaceId ? spaceById(curSourceSpaceId) : null;
    if (!sourceSp || ids.indexOf(sourceSp.id) < 0) { curSourceSpaceId = null; sourceSp = null; }
    var sourceNote = $("#catSourceNote");
    if (sourceNote) {
      sourceNote.hidden = !sourceSp;
      if (sourceSp) $("#catSourceName").textContent = sourceSp.name;
    }
    catSubtypeFilter = "All";
    renderSubFilterChips();
    renderSubtypes();
    $("#catFeats").innerHTML = (CAT_FEATS[cat] || []).map(function (f) {
      return "<li>" + FEAT_CHECK + "<span>" + f + "</span></li>";
    }).join("");
    showView("category");
  }
  $("#catBack").addEventListener("click", function () { showView("home"); });
  $$("[data-catswitch]").forEach(function (b) {
    b.addEventListener("click", function () { openCategory(b.dataset.catswitch); });
  });
  $("#catSearchBtn").addEventListener("click", function () { openSearch(curCatScreen); });

  /* ---------- category sub-types + booking page ----------
     Flow: home space-type tile -> category page (sub-type filter + grid) ->
     sub-type detail page (tabbed space screen) -> booking page. */
  var SUBTYPES = {
    coworking: [
      ["Conference Room", "Boardroom seating with screens & video conferencing", P_BOARD],
      ["Meeting Room", "Small-group meetings with presentation gear", P_GLASS],
      ["Private Cabin", "Lockable cabin for focused individual work", P_LOUNGE],
      ["Team Suite", "Space for 4–25 people with desks & storage", P_TEAM],
      ["Hot Desk", "Flexible desk on an open shared floor", P_CAFE],
      ["Dedicated Desk", "Your own desk, reserved every day", P_DESKS]
    ],
    clinic: [
      ["Consultation Room", "Ready-to-practice consultation suites", P_CLINIC],
      ["Dental Suite", "Surgery-ready dental rooms & prep areas", P_CLINIC],
      ["Physio Studio", "Treatment bays with equipment access", P_BOARD],
      ["Diagnostic Lab", "Lab & imaging-ready clinical space", P_GLASS],
      ["Day-care Ward", "Short-stay care rooms with patient lounge", P_LOUNGE]
    ],
    studio: [
      ["Recording Studio", "Sound-treated rooms for audio & podcasts", P_STUDIO],
      ["Photo Studio", "Daylight floor with lighting rigs", P_CAFE],
      ["Video Shoot Floor", "Large floor for shoots & streaming", P_TEAM],
      ["Creator Pod", "Compact pod for solo creators", P_DESKS],
      ["Edit Suite", "Quiet suite for editing & post-production", P_LOUNGE]
    ],
    warehouse: [
      ["Storage Bay", "Racked storage bays, by the pallet", P_WAREHOUSE],
      ["Packing & Dispatch", "Benches, dispatch desk & dock access", P_WAREHOUSE],
      ["Cold Storage", "Temperature-controlled rooms & slots", P_GLASS],
      ["Fulfilment Centre", "Dedicated fulfilment zone with support", P_DESKS]
    ],
    virtual: [
      ["Virtual Office Address", "Prestigious city address for your business", P_GLASS],
      ["Mail Handling", "Post, parcels & scanning handled for you", P_LOUNGE],
      ["GST Registration Address", "Registration-ready address with support", P_DESKS],
      ["Meeting Credits", "Meeting rooms & boardrooms by the hour", P_BOARD]
    ]
  };
  var catSubtypeFilter = "All";
  var curSubtypeName = null;
  function subtypeSizes(cat, name) {
    return (name && SUBTYPE_SIZES[name]) || SIZES[cat] || SIZES.coworking;
  }
  function sizePriceFor(sp, size) {
    var month = Math.round(sp.price * size[2] / 10) * 10;
    var day = Math.max(10, Math.round(month / 22 / 10) * 10);
    return { month: month, day: day };
  }
  function subtypeStartPrice(cat, name) {
    var ids = HOME_PICKS[cat] || HOME_PICKS.coworking;
    var sizes = subtypeSizes(cat, name);
    return ids.reduce(function (m, id) {
      var sp = spaceById(id);
      if (!sp) return m;
      return Math.min(m, sizePriceFor(sp, sizes[0]).day);
    }, Infinity);
  }
  function renderSubFilterChips() {
    var names = (SUBTYPES[curCatScreen] || []).map(function (s) { return s[0]; });
    $("#catSubFilter").innerHTML = ["All"].concat(names).map(function (f) {
      return `<button type="button" class="mini-chip${f === catSubtypeFilter ? " active" : ""}" data-subfilter="${f}">${f}</button>`;
    }).join("");
  }
  function renderSubtypes() {
    var cat = curCatScreen;
    var items = (SUBTYPES[cat] || []).filter(function (s) { return catSubtypeFilter === "All" || s[0] === catSubtypeFilter; });
    var count = (HOME_PICKS[cat] || []).length;
    $("#catSubtypeGrid").innerHTML = items.map(function (s) {
      var sizeCount = subtypeSizes(cat, s[0]).length;
      var from = subtypeStartPrice(cat, s[0]);
      return `<button type="button" class="subtype-card2" data-subtype="${s[0]}" aria-label="View ${s[0]} locations and sizes">
        <img src="${img(s[2], 500)}" alt="" />
        <span class="subtype-shade" aria-hidden="true"></span>
        <span class="subtype-count2">${count} locations</span>
        <span class="subtype-label2"><small>from ${fmt(from)}/day · ${sizeCount} sizes</small><strong>${s[0]}</strong><span>${s[1]}</span></span>
      </button>`;
    }).join("");
  }
  function openSubtypeOptions(name) {
    var cat = curCatScreen;
    var list = SUBTYPES[cat] || [];
    var def = list.find(function (s) { return s[0] === name; }) || list[0];
    if (!def) return;
    curOptionsSubtype = def[0];
    curOptionsCat = cat;
    categoryScrollTop = $(".app-main").scrollTop;
    optionsScrollTop = 0;

    var sizes = subtypeSizes(cat, def[0]);
    var locations = (HOME_PICKS[cat] || HOME_PICKS.coworking).map(spaceById).filter(Boolean);
    locations.sort(function (a, b) {
      if (a.id === curSourceSpaceId) return -1;
      if (b.id === curSourceSpaceId) return 1;
      return 0;
    });
    var from = locations.reduce(function (m, sp) {
      return Math.min(m, sizePriceFor(sp, sizes[0]).day);
    }, Infinity);

    $("#optionsCatPill").textContent = (CATEGORY_SCREENS[cat] && CATEGORY_SCREENS[cat].title) || "Workspace";
    $("#optionsTitle").textContent = def[0];
    $("#optionsSub").textContent = def[1];
    $("#optionsStats").innerHTML = [
      [String(locations.length), "locations"],
      [String(sizes.length), "sizes"],
      [fmt(from), "from /day"]
    ].map(function (s) { return "<span><strong>" + s[0] + "</strong>" + s[1] + "</span>"; }).join("");
    $("#optionsLede").textContent = "Tap a size at any location to open its detail page.";

    $("#optionsList").innerHTML = locations.map(function (sp) {
      var photo = HOME_PHOTO[sp.id + ":" + cat] || sp.img;
      var source = sp.id === curSourceSpaceId;
      return `<article class="opt-loc-card" aria-label="${sp.name}">
        <div class="opt-loc-head">
          <img class="opt-loc-img" src="${img(photo, 600)}" alt="" />
          <div class="opt-loc-info">
            <div class="opt-loc-top"><span class="opt-loc-cat">${CAT_LABELS[cat] || "Workspace"}</span><span class="opt-loc-rate"><span class="star">★</span> ${sp.rating.toFixed(1)}</span></div>
            <h2 class="opt-loc-name">${sp.name}</h2>
            <p class="opt-loc-area">${PIN_SVG}${sp.area}</p>
            ${source ? '<span class="opt-loc-source">Your starting point</span>' : ""}
          </div>
        </div>
        <div class="opt-size-head"><span>Choose a size</span><span>${sizes.length} options</span></div>
        <div class="opt-size-list">${sizes.map(function (s, i) {
          var p = sizePriceFor(sp, s);
          return `<button type="button" class="opt-size-row" data-optionspace="${sp.id}" data-optionsize="${i}" aria-label="Choose ${s[0]} at ${sp.name}">
            <span class="opt-size-main"><strong>${s[0]}</strong><small>${s[1]}</small></span>
            <span class="opt-size-price"><strong>${fmt(p.day)}</strong><small>/day</small><span>${fmt(p.month)}/mo</span></span>
            <span class="opt-size-go">${ARROW_R}</span>
          </button>`;
        }).join("")}</div>
      </article>`;
    }).join("");

    showView("options");
  }
  $("#catSubFilter").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-subfilter]") : null;
    if (!b) return;
    catSubtypeFilter = b.dataset.subfilter;
    renderSubFilterChips();
    renderSubtypes();
  });
  $("#catSubtypeGrid").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-subtype]") : null;
    if (b) openSubtypeOptions(b.dataset.subtype);
  });
  $("#optionsBack").addEventListener("click", function () {
    showView("category");
    var mainEl = $(".app-main");
    if (mainEl) mainEl.scrollTop = categoryScrollTop;
  });
  $("#optionsList").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-optionspace]") : null;
    if (!b) return;
    var sp = spaceById(b.dataset.optionspace);
    if (!sp) return;
    optionsScrollTop = $(".app-main").scrollTop;
    openDetail(sp.id, {
      cat: curOptionsCat,
      subtypeName: curOptionsSubtype,
      sizeIdx: +b.dataset.optionsize,
      backTo: "options"
    });
  });
  function renderAddonInfo() {
    var el = $("#dAddonInfo");
    if (!el) return;
    el.innerHTML = ADDONS.map(function (a) {
      return `<button type="button" class="addon-info-row" data-addoninfo="${a.id}"><span class="addon-info-main"><strong>${a.name}</strong><small>${a.desc}</small></span><span class="addon-info-price">${fmt(a.price)}/mo</span></button>`;
    }).join("");
  }
  var dAddonInfoEl = $("#dAddonInfo");
  if (dAddonInfoEl) dAddonInfoEl.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-addoninfo]") : null;
    if (b) openBooking();
  });
  function openBooking() {
    if (!curSpace) return;
    $("#bSummaryImg").src = img(curSpace.gallery[0], 500);
    $("#bSummaryImg").alt = curSpace.name;
    $("#bSummaryName").textContent = curSpace.name;
    $("#bSummaryMeta").textContent = (curSubtypeName || CAT_LABELS[curSpace._cat] || "Coworking") + " · " + curSpace.area;
    $("#bSummaryPrice").textContent = fmt(sizePriceFor(curSpace, curSpace._sizes[sizeIdx]).day) + "/day";
    configConfirmed = false;
    $("#cfgConfirmCard").hidden = false;
    $("#bookingStep2").hidden = true;
    renderConfigRows();
    updateTotal();
    showView("booking");
  }
  /* Detail-page Book button removed; sticky Book now bar opens the booking page. */
  $("#bookingBack").addEventListener("click", function () { showView("detail"); });

  /* ---------- booking flow: add-on variants, date/time sheet, coupon/wallet, invoice ----------
     Structure follows the supplied booking-flow reference screens (configuration
     summary, equipment & services option sheets, coupon + wallet, breakdown,
     Review & Pay, confirmation, billing & invoice) in WorkNest app styling. */
  var ADDON_VARIANTS = {
    "meeting-hours": [
      { name: "Standard · 4 hrs", desc: "4 extra meeting-room hours every month", price: 999 },
      { name: "Plus · 10 hrs", desc: "10 extra hours every month", price: 1499, popular: true },
      { name: "Unlimited · 20 hrs", desc: "20 extra hours every month", price: 2499 }
    ],
    "parking": [
      { name: "Open parking", desc: "Shared open parking slot", price: 1500 },
      { name: "Covered parking", desc: "Covered four-wheeler parking", price: 2500, popular: true },
      { name: "EV charging slot", desc: "Covered parking with EV charging", price: 3499 }
    ],
    "coffee": [
      { name: "Classic", desc: "Filter coffee & tea plan", price: 699 },
      { name: "Premium", desc: "Specialty coffee and snacks", price: 999, popular: true },
      { name: "Barista", desc: "Barista counter access & beans", price: 1799 }
    ],
    "printing": [
      { name: "Starter · 200 pages", desc: "200 printed pages every month", price: 399 },
      { name: "Standard · 500 pages", desc: "500 pages every month", price: 699, popular: true },
      { name: "Office · 1,500 pages", desc: "1,500 pages every month", price: 1299 }
    ],
    "booths": [
      { name: "Flex booth access", desc: "First-come phone booth access", price: 499 },
      { name: "Priority booths", desc: "Reserved booth access for calls", price: 799, popular: true },
      { name: "Dedicated booth", desc: "Your own booth, reserved daily", price: 1499 }
    ],
    "guests": [
      { name: "4 guest passes", desc: "4 guest passes every month", price: 499 },
      { name: "8 guest passes", desc: "8 guest passes every month", price: 899, popular: true },
      { name: "20 guest passes", desc: "20 guest passes every month", price: 1699 }
    ],
    "monitors": [
      { name: "Single monitor", desc: "One external monitor & setup", price: 799 },
      { name: "Dual setup", desc: "Dual monitors, ergonomic chair", price: 1299, popular: true },
      { name: "Dual + sit-stand", desc: "Dual monitors & electric desk", price: 1999 }
    ],
    "mail": [
      { name: "Digital mail", desc: "Mail scanning to your inbox", price: 299 },
      { name: "Mail & courier", desc: "Post, parcels and scanning", price: 499, popular: true },
      { name: "Registered address", desc: "Business address + mail handling", price: 999 }
    ]
  };
  var couponApplied = false;
  var walletOn = false;
  var sheetAddonId = null;
  var sheetVariantIdx = -1;

  function renderAddons() {
    var el = $("#dAddons");
    if (!el) return;
    el.innerHTML = ADDONS.map(function (a) {
      var v = selectedAddons.get(a.id);
      return `<button type="button" class="addon-group-row${v ? " active" : ""}" data-addonopen="${a.id}" aria-pressed="${!!v}">
        <span class="addon-icon">${ADDON_ICONS[a.id] || ""}</span>
        <span class="addon-group-main"><strong>${a.name}</strong><small>${v ? "1 selected — " + v.name : "No selected"}</small></span>
        <span class="addon-group-btn">${v ? "Change" : "Add"}</span>
      </button>`;
    }).join("") + equipRowsHtml();
  }
  var sheetSource = "generic";
  var sheetEquipItem = null;
  var sheetEquipKey = null;
  function renderAddonSheet() {
    var isEquip = sheetSource === "equip";
    var a = isEquip ? null : ADDONS.find(function (x) { return x.id === sheetAddonId; });
    if (!isEquip && !a) return;
    var variants = isEquip ? equipVariants(sheetEquipItem) : (ADDON_VARIANTS[a.id] || []);
    $("#addonSheetTitle").textContent = isEquip ? sheetEquipItem.name : a.name;
    $("#addonSheetSub").textContent = "Select an option for your booking";
    $("#addonSheetOptions").innerHTML = variants.map(function (v, i) {
      var sel = i === sheetVariantIdx;
      return `<button type="button" class="addon-opt${sel ? " selected" : ""}" data-variant="${i}" aria-pressed="${sel}">
        <span class="addon-opt-ic">${isEquip ? ICON_GEAR : (ADDON_ICONS[a.id] || "")}</span>
        <span class="addon-opt-main"><strong>${v.name}</strong><small>${v.desc}</small></span>
        <span class="addon-opt-side">
          ${v.popular ? '<span class="addon-opt-pop">Popular</span>' : ""}
          <span class="addon-opt-price">${fmt(v.price)}<small>/month</small></span>
          <span class="addon-opt-check">${CHECK_SVG}</span>
        </span>
      </button>`;
    }).join("");
    var est = $("#addonSheetEstimate");
    if (sheetVariantIdx >= 0) {
      var v = variants[sheetVariantIdx];
      var months = +$("#dDuration").value || 1;
      var factor = DURATION_FACTORS[months] || 1;
      est.hidden = false;
      $("#addonSheetEstimateVal").textContent = fmt(Math.round(v.price * factor));
      $("#addonSheetEstimateNote").textContent = "for " + $("#dDuration").options[$("#dDuration").selectedIndex].text + " · +18% GST in bill";
    } else {
      est.hidden = true;
    }
  }
  function openAddonSheet(id) {
    sheetSource = "generic";
    sheetEquipItem = null;
    sheetAddonId = id;
    var cur = selectedAddons.get(id);
    var variants = ADDON_VARIANTS[id] || [];
    sheetVariantIdx = -1;
    if (cur) {
      for (var i = 0; i < variants.length; i++) if (variants[i].name === cur.name) sheetVariantIdx = i;
    }
    renderAddonSheet();
    openModal($("#addonSheet"));
  }
  function openEquipSheet(itemName) {
    var items = subtypeEquipItems(curSpace._cat, curSubtypeName);
    var item = null;
    for (var i = 0; i < items.length; i++) if (items[i].name === itemName) item = items[i];
    if (!item) return;
    sheetSource = "equip";
    sheetEquipItem = item;
    sheetEquipKey = equipKey(item);
    var cur = selectedEquip.get(sheetEquipKey);
    var variants = equipVariants(item);
    sheetVariantIdx = -1;
    if (cur) {
      for (var j = 0; j < variants.length; j++) if (variants[j].name === cur.name) sheetVariantIdx = j;
    }
    renderAddonSheet();
    openModal($("#addonSheet"));
  }
  var dAddonsEl = $("#dAddons");
  if (dAddonsEl) dAddonsEl.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-addonopen]") : null;
    if (b) openAddonSheet(b.dataset.addonopen);
    var eb = e.target.closest ? e.target.closest("[data-equipopen]") : null;
    if (eb) openEquipSheet(eb.dataset.equipopen);
  });
  $("#addonSheetOptions").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-variant]") : null;
    if (!b) return;
    var idx = +b.dataset.variant;
    sheetVariantIdx = idx === sheetVariantIdx ? -1 : idx;
    renderAddonSheet();
  });
  $("#addonSheetConfirm").addEventListener("click", function () {
    if (sheetSource === "equip") {
      if (sheetVariantIdx >= 0) {
        var ev = equipVariants(sheetEquipItem)[sheetVariantIdx];
        if (ev) selectedEquip.set(sheetEquipKey, ev);
      } else {
        selectedEquip.delete(sheetEquipKey);
      }
      closeModal($("#addonSheet"));
      renderAddons();
      renderEquipment();
      updateTotal();
      toast(sheetVariantIdx >= 0 ? "Equipment added to your bill." : "Equipment removed.");
      return;
    }
    if (sheetVariantIdx >= 0) {
      var v = (ADDON_VARIANTS[sheetAddonId] || [])[sheetVariantIdx];
      if (v) selectedAddons.set(sheetAddonId, v);
    } else {
      selectedAddons.delete(sheetAddonId);
    }
    closeModal($("#addonSheet"));
    renderAddons();
    updateTotal();
    toast(sheetVariantIdx >= 0 ? "Add-on updated in your bill." : "Add-on removed.");
  });

  /* Configuration summary rows on the booking page */
  function setCfgState(el, done) {
    if (!el) return;
    el.classList.toggle("ok", !!done);
    el.textContent = done ? "✓" : "›";
  }
  function renderConfigRows() {
    if (!curSpace) return;
    var size = curSpace._sizes[sizeIdx];
    $("#cfgTypeVal").textContent = curSubtypeName || CAT_LABELS[curSpace._cat] || "—";
    $("#cfgSizeVal").textContent = size[0] + " · " + size[1];
    var dateText = $("#dDate").value ? new Date($("#dDate").value + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not selected";
    $("#cfgDateVal").textContent = dateText;
    $("#cfgTimeVal").textContent = $("#dTime").value || "—";
    $("#cfgPassVal").textContent = PASSES[passIdx].name;
    $("#cfgDurVal").textContent = $("#dDuration").options[$("#dDuration").selectedIndex].text;
    setCfgState($("#cfgDateState"), !!$("#dDate").value);
    setCfgState($("#cfgTimeState"), !!$("#dTime").value);
    setCfgState($("#cfgTypeState"), configConfirmed);
    setCfgState($("#cfgSizeState"), configConfirmed);
    setCfgState($("#cfgPassState"), configConfirmed);
    setCfgState($("#cfgDurState"), configConfirmed);
  }
  function scrollToEl(id) { scrollElIntoMain(document.getElementById(id)); }

  /* Configuration option sheets (space type, size, pass, duration) */
  var cfgSheetKind = null;
  function cfgSheetTitle(kind) {
    return { type: "Space type", size: "Workspace size", pass: "Pass", duration: "Duration" }[kind] || "Configuration";
  }
  function cfgSheetSub(kind) {
    return {
      type: "Choose the type of space you need at this location.",
      size: "Pick the size that fits your team.",
      pass: "Choose how you want to access this workspace.",
      duration: "Longer commitments lower your monthly rate."
    }[kind] || "";
  }
  function cfgSheetOptions(kind) {
    if (!curSpace) return [];
    if (kind === "type") {
      return (SUBTYPES[curSpace._cat] || []).map(function (s) {
        var sizes = subtypeSizes(curSpace._cat, s[0]);
        var from = sizes.reduce(function (m, sz) { return Math.min(m, sizePriceFor(curSpace, sz).day); }, Infinity);
        return { value: s[0], title: s[0], meta: s[1], price: isFinite(from) ? "From " + fmt(from) + "/day" : "", selected: s[0] === curSubtypeName };
      });
    }
    if (kind === "size") {
      return curSpace._sizes.map(function (s, i) {
        var p = sizePriceFor(curSpace, s);
        return { value: i, title: s[0], meta: s[1], price: fmt(p.day) + "/day · " + fmt(p.month) + "/mo", selected: i === sizeIdx };
      });
    }
    if (kind === "pass") {
      return PASSES.map(function (p, i) {
        return { value: i, title: p.name, meta: PASS_NOTES[i] || "", price: p.unit, selected: i === passIdx };
      });
    }
    return [
      { value: 1, title: "1 month", meta: "Standard monthly commitment", price: "No discount", selected: (+$("#dDuration").value || 1) === 1 },
      { value: 3, title: "3 months", meta: "A quarter of access, billed upfront", price: "Save 5%", selected: (+$("#dDuration").value || 1) === 3 },
      { value: 6, title: "6 months", meta: "Half-year commitment at a lower rate", price: "Save 10%", selected: (+$("#dDuration").value || 1) === 6 },
      { value: 12, title: "12 months", meta: "Best value for a full year", price: "Save 15%", selected: (+$("#dDuration").value || 1) === 12 }
    ];
  }
  function openConfigSheet(kind) {
    if (!curSpace) return;
    cfgSheetKind = kind;
    $("#configSheetTitle").textContent = cfgSheetTitle(kind);
    $("#configSheetSub").textContent = cfgSheetSub(kind);
    $("#configSheetList").innerHTML = cfgSheetOptions(kind).map(function (o) {
      return `<button type="button" class="cfg-sheet-opt${o.selected ? " selected" : ""}" data-cfgval="${o.value}" aria-pressed="${o.selected}">
        <span class="cfg-sheet-main"><strong>${o.title}</strong><small>${o.meta}</small></span>
        <span class="cfg-sheet-side"><span class="cfg-sheet-price">${o.price}</span><span class="cfg-sheet-check">${CHECK_SVG}</span></span>
      </button>`;
    }).join("");
    openModal($("#configSheet"));
  }
  function setBookingType(name) {
    if (!curSpace) return;
    var sizes = subtypeSizes(curSpace._cat, name);
    if (!sizes.length) return;
    curSubtypeName = name;
    curSpace._sizes = sizes;
    sizeIdx = 0;
    selectedAddons = new Map();
    selectedEquip = new Map();
    renderAddons();
    var metaEl = $("#bSummaryMeta");
    if (metaEl) metaEl.textContent = name + " · " + curSpace.area;
    updateTotal();
  }
  $("#configSheetList").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-cfgval]") : null;
    if (!b) return;
    var kind = cfgSheetKind;
    var val = b.dataset.cfgval;
    closeModal($("#configSheet"));
    if (kind === "type") {
      setBookingType(val);
      toast("Space type updated to " + val + ".");
    } else if (kind === "size") {
      sizeIdx = +val;
      updateTotal();
      toast("Workspace size updated.");
    } else if (kind === "pass") {
      passIdx = +val;
      updateTotal();
      toast("Pass updated to " + PASSES[passIdx].name + ".");
    } else if (kind === "duration") {
      $("#dDuration").value = val;
      updateTotal();
      toast("Duration updated to " + $("#cfgDurVal").textContent + ".");
    }
  });
  $("#cfgConfirmBtn").addEventListener("click", function () {
    configConfirmed = true;
    renderConfigRows();
    var gate = $("#cfgConfirmCard");
    if (gate) gate.hidden = true;
    var step2 = $("#bookingStep2");
    if (step2) step2.hidden = false;
    shell.classList.add("booking-bar-active");
    updateTotal();
    scrollToEl("addonsTitle");
    toast("Workspace confirmed — add extras or continue to payment.");
  });
  $("#cfgChangeBtn").addEventListener("click", function () { openConfigSheet("type"); });
  $("#cfgTypeRow").addEventListener("click", function () { openConfigSheet("type"); });
  $("#cfgSizeRow").addEventListener("click", function () { openConfigSheet("size"); });
  $("#cfgPassRow").addEventListener("click", function () { openConfigSheet("pass"); });
  $("#cfgDurRow").addEventListener("click", function () { openConfigSheet("duration"); });
  $("#cfgDateRow").addEventListener("click", function () { openDateTimeSheet(); });
  $("#cfgTimeRow").addEventListener("click", function () { openDateTimeSheet(); });

  /* Coupon + wallet */
  $("#couponApply").addEventListener("click", function () {
    var code = $("#couponInput").value.trim().toUpperCase();
    var err = $("#couponError");
    if (code === "WORKNEST10") {
      couponApplied = true;
      err.textContent = "";
      $("#couponApplied").hidden = false;
      $("#couponAppliedText").textContent = code + " applied — 10% off workspace & add-ons";
      updateTotal();
      toast("Coupon applied — 10% off.");
    } else {
      err.textContent = code ? "This coupon is not valid. Try WORKNEST10." : "Enter a coupon code first.";
    }
  });
  $("#couponRemove").addEventListener("click", function () {
    couponApplied = false;
    $("#couponInput").value = "";
    $("#couponApplied").hidden = true;
    updateTotal();
  });
  $("#walletToggle").addEventListener("change", function () {
    walletOn = this.checked;
    updateTotal();
  });

  /* Move-in date & time sheet */
  var dtIso = "", dtSeg = "afternoon", dtTime = "";
  function dtIsoOf(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function dtHour24(t) {
    var h = parseInt(t, 10);
    var pm = /PM/.test(t);
    if (pm) return h === 12 ? 12 : h + 12;
    return h === 12 ? 0 : h;
  }
  function dtSlotsFor(seg) {
    return TIME_SLOTS.filter(function (t) {
      var h = dtHour24(t);
      if (seg === "morning") return h < 12;
      if (seg === "afternoon") return h >= 12 && h < 18;
      return h >= 18;
    });
  }
  function renderDateTimeSheet() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var html = "";
    for (var i = 0; i < 7; i++) {
      var d = new Date(today);
      d.setDate(d.getDate() + i);
      var iso = dtIsoOf(d);
      html += `<button type="button" class="dt-date${iso === dtIso ? " selected" : ""}" data-dtiso="${iso}"><small>${d.toLocaleDateString("en-IN", { weekday: "short" })}</small><strong>${d.getDate()}</strong><small>${d.toLocaleDateString("en-IN", { month: "short" })}</small></button>`;
    }
    $("#dtDates").innerHTML = html;
    $$("#dtSegments .dt-seg").forEach(function (b) { b.classList.toggle("active", b.dataset.seg === dtSeg); });
    var slots = dtSlotsFor(dtSeg);
    if (slots.indexOf(dtTime) < 0) dtTime = slots[0] || "";
    $("#dtTimes").innerHTML = slots.map(function (t) {
      return `<button type="button" class="dt-time${t === dtTime ? " selected" : ""}" data-dttime="${t}">${t}</button>`;
    }).join("");
  }
  function openDateTimeSheet() {
    dtIso = $("#dDate").value || dtIsoOf(new Date());
    dtTime = $("#dTime").value || "12:00 PM";
    var h = dtHour24(dtTime);
    dtSeg = h < 12 ? "morning" : h < 18 ? "afternoon" : "evening";
    renderDateTimeSheet();
    openModal($("#dateTimeSheet"));
  }
  $("#dtDates").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-dtiso]") : null;
    if (!b) return;
    dtIso = b.dataset.dtiso;
    renderDateTimeSheet();
  });
  $("#dtSegments").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-seg]") : null;
    if (!b) return;
    dtSeg = b.dataset.seg;
    renderDateTimeSheet();
  });
  $("#dtTimes").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-dttime]") : null;
    if (!b) return;
    dtTime = b.dataset.dttime;
    renderDateTimeSheet();
  });
  $("#dtConfirm").addEventListener("click", function () {
    $("#dDate").value = dtIso;
    if (dtTime) $("#dTime").value = dtTime;
    closeModal($("#dateTimeSheet"));
    updateTotal();
    toast("Date & time updated.");
  });

  /* Billing & invoice */
  var invCurrent = null;
  function openInvoice(b) {
    if (!b) return;
    invCurrent = b;
    var user = getUser() || {};
    var br = b.breakdown || {};
    var sp = spaceById(b.spaceId);
    $("#invNo").textContent = "#" + String(b.ref || "").replace("WN-", "INV-");
    var issued = b.bookedAt ? new Date(b.bookedAt) : new Date();
    $("#invIssued").textContent = issued.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    $("#invFrom").textContent = sp ? sp.area : b.spaceName;
    $("#invBillName").textContent = user.name || "WorkNest Member";
    $("#invBillSub").textContent = "Client ID: " + (user.email || "Guest member");
    $("#invSpace").textContent = b.spaceName;
    $("#invType").textContent = (CAT_LABELS[b.category] || b.category || "Workspace") + " · " + b.pass;
    var invoicePhase = bookingPhase(b);
    var invPaidEl = $("#invPaid");
    if (invPaidEl) {
      invPaidEl.textContent = invoicePhase === "cancelled" ? "Refunded" : "Paid";
      invPaidEl.classList.toggle("inv-refunded", invoicePhase === "cancelled");
    }
    $("#invDuration").textContent = b.dateText + " · " + b.duration;
    var months = parseInt(b.duration, 10) || 1;
    var factor = DURATION_FACTORS[months] || 1;
    var lines = "";
    lines += '<div class="bill-sec-label">Core</div>';
    lines += `<div class="bill-row"><span>Workspace — ${bookingTypeLabel(b)} · ${bookingSizeLabel(b)}</span><strong>${fmt(br.amount || 0)}</strong></div>`;
    lines += `<div class="bill-row"><span>Service fee</span><strong>${fmt(br.fee || 500)}</strong></div>`;
    if (b.addons && b.addons.length) {
      lines += '<div class="bill-sec-label">Add-ons &amp; taxes</div>';
      b.addons.forEach(function (a) {
        lines += `<div class="bill-row"><span>${a.name}</span><strong>${fmt(Math.round(a.price * factor))}</strong></div>`;
      });
    }
    if (br.discount) lines += `<div class="bill-row bill-discount"><span>Coupon discount</span><strong>−${fmt(br.discount)}</strong></div>`;
    lines += `<div class="bill-row"><span>GST (18%)</span><strong>${fmt(br.gst || 0)}</strong></div>`;
    if (br.walletDeduct) lines += `<div class="bill-row bill-wallet"><span>Wallet deduction</span><strong>−${fmt(br.walletDeduct)}</strong></div>`;
    $("#invLines").innerHTML = lines;
    $("#invTotal").textContent = fmt(b.total);
    var grossEl = $("#invGross");
    if ((br.discount || br.walletDeduct) && br.grossTotal) {
      grossEl.hidden = false;
      grossEl.textContent = "Subtotal " + fmt(br.grossTotal);
    } else {
      grossEl.hidden = true;
    }
    showView("invoice");
  }
  $("#invoiceBack").addEventListener("click", function () { showView("bookings"); renderBookings(); });
  $("#bkDInvoice").addEventListener("click", function () {
    if (!bkDetailCurrent) return;
    openInvoice(bkDetailCurrent);
  });
  $("#invShare").addEventListener("click", function () {
    if (!invCurrent) return;
    var text = "WorkNest invoice " + String(invCurrent.ref || "").replace("WN-", "INV-") + " — " + invCurrent.spaceName + ", total paid " + fmt(invCurrent.total);
    if (navigator.share) {
      navigator.share({ title: "WorkNest invoice", text: text }).catch(function () { /* dismissed */ });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("Invoice details copied."); }).catch(function () { toast(text); });
    } else {
      toast(text);
    }
  });
  $("#invDownload").addEventListener("click", function () {
    if (!invCurrent) return;
    var b = invCurrent;
    var br = b.breakdown || {};
    var rows = $("#invLines").innerHTML;
    var doc = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>WorkNest Invoice " + b.ref + "</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#122620}h1{font-size:22px}.row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dashed #ccc}.muted{color:#64736c}</style></head><body>"
      + "<h1>WorkNest Invoice</h1><p class='muted'>" + $("#invNo").textContent + " · Issued " + $("#invIssued").textContent + " · Paid</p>"
      + "<p><strong>From:</strong> WorkNest, " + $("#invFrom").textContent + "<br><strong>Bill to:</strong> " + $("#invBillName").textContent + "</p>"
      + "<p><strong>Workspace:</strong> " + b.spaceName + "<br><strong>Duration:</strong> " + b.dateText + " · " + b.duration + "</p>"
      + rows.replace(/class="[^"]*"/g, "")
      + "<h2>Total paid: " + fmt(b.total) + "</h2></body></html>";
    var blob = new Blob([doc], { type: "text/html" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "worknest-invoice-" + b.ref + ".html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    toast("Invoice downloaded.");
  });
  $("#cHomeBtn").addEventListener("click", function () { showView("home"); });

  /* ---------- per-sub-workspace data + equipment-as-addons ----------
     Every sub-workspace (Conference Room, Hot Desk, Dental Suite, Cold Storage…)
     has its own intro, specs and equipment list. Equipment items act as
     bookable add-ons: choosing a variant in the sheet adds it to the booking bill. */
  var selectedEquip = new Map();
  var ICON_GEAR = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h9M17 8h3M4 16h3M11 16h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="8" r="2.2" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="16" r="2.2" stroke="currentColor" stroke-width="1.8"/></svg>';
  var SUBTYPE_DATA = {
    "Conference Room": { intro: "A boardroom-style conference room with theatre seating, a large presentation display and hybrid video-conferencing, set up before you arrive.", specs: [["Capacity", "10–20 people"], ["Display", "86-inch 4K + video bar"], ["Layout", "Theatre / boardroom"]], equipment: [
      ["86-inch Presentation Display", "CD-8601", "Wall A", "Display", "86 inch 4K", "available", 2999],
      ["Video Conferencing Bar", "VC-2210", "Table Centre", "Camera", "4K auto-frame", "available", 1499],
      ["Acoustic Wall Panels", "AP-1180", "Walls", "Coverage", "12 panels", "available", 999],
      ["Conference Table · 20-seat", "CT-3320", "Centre", "Seats", "20 people", "inuse", 1999]] },
    "Meeting Room": { intro: "A smaller meeting room for focused small-group sessions, with presentation screen and glass whiteboard walls.", specs: [["Capacity", "4–8 people"], ["Display", "55-inch screen"], ["Extras", "Glass whiteboard walls"]], equipment: [
      ["55-inch Meeting Display", "MD-5510", "Wall B", "Display", "55 inch 4K", "available", 1499],
      ["Glass Whiteboard Wall", "WB-2204", "Wall A", "Size", "6 ft wall", "available", 799],
      ["Ceiling Speaker", "SP-3310", "Ceiling", "Range", "8 m", "available", 599],
      ["Table Speakerphone", "TS-1108", "Table", "Range", "5 m", "maintenance", 499]] },
    "Private Cabin": { intro: "A lockable private cabin for one or two people — your own door, desk and storage, with shared lounge access outside.", specs: [["Capacity", "1–2 people"], ["Door", "Lockable cabin"], ["Furnishing", "Desk, chair & locker"]], equipment: [
      ["Ergonomic Chair", "EC-9012", "Cabin", "Type", "Mesh lumbar", "available", 999],
      ["Monitor Arm · Dual", "MA-2210", "Desk", "Arms", "Dual monitor", "available", 699],
      ["Acoustic Door Seal", "DS-1104", "Door", "Reduction", "32 dB", "available", 399],
      ["Desk Lamp", "DL-5510", "Desk", "Type", "LED warm", "available", 299]] },
    "Team Suite": { intro: "A private suite for teams of 4 to 25, with per-person desks, lockers and your own meeting corner.", specs: [["Team size", "4–25 people"], ["Area", "450–2,300 sq.ft."], ["Storage", "Lockers included"]], equipment: [
      ["Team Desk Cluster", "DC-1040", "Suite A", "Per desk", "Modular", "available", 3999],
      ["Locker Bank", "LK-2215", "Entry", "Count", "1 per person", "available", 1499],
      ["Printer & Scanner", "PR-3310", "Suite Corner", "Pages", "500 / month", "available", 1299],
      ["Whiteboard Wall", "WB-7741", "Wall", "Size", "Large", "available", 799]] },
    "Hot Desk": { intro: "A flexible hot desk on the shared floor — first come, first served, with lounge, café and phone booths around you.", specs: [["Access", "Shared floor"], ["Hours", "8 AM – 10 PM"], ["Seat", "First-come"]], equipment: [
      ["Monitor Arm · Single", "MA-2210", "Hot Desk Zone", "Arms", "Single monitor", "inuse", 499],
      ["Laptop Riser", "LR-1180", "Hot Desk Zone", "Material", "Aluminium", "available", 299],
      ["Universal Dock", "UD-5520", "Desk", "Ports", "USB-C hub", "available", 399],
      ["Desk Lamp", "DL-5510", "Desk", "Type", "LED warm", "available", 299]] },
    "Dedicated Desk": { intro: "Your own reserved desk every day, with lockable storage and 24×7 access — the same seat, ready when you arrive.", specs: [["Seat", "Reserved daily"], ["Storage", "Lockable pedestal"], ["Access", "24×7"]], equipment: [
      ["Monitor Arm · Dual", "MA-2210", "Dedicated Zone", "Arms", "Dual monitor", "available", 699],
      ["Lockable Pedestal", "LP-1180", "Desk", "Drawers", "3 lockable", "available", 799],
      ["Personal Desk Lamp", "DL-5510", "Desk", "Type", "LED warm", "available", 299],
      ["Cable Manager Kit", "CM-3310", "Desk", "Kit", "Cable tray", "available", 249]] },
    "Consultation Room": { intro: "A calm, ready-to-practice consultation room with examination couch, handwash station and sound privacy for appointments.", specs: [["Use", "1-on-1 consultations"], ["Privacy", "Sound-insulated"], ["Furnishing", "Couch & seating"]], equipment: [
      ["Examination Couch", "EC-2207", "Consult 1", "Height", "Adjustable", "available", 1499],
      ["Doctor Chair", "DC-1180", "Consult 1", "Type", "Medical stool", "available", 799],
      ["Handwash Station", "HW-2210", "Corner", "Material", "316 steel", "available", 999],
      ["Privacy Screen", "PS-3310", "Room", "Panels", "3-panel", "available", 599]] },
    "Dental Suite": { intro: "A surgery-ready dental suite with operating chair, delivery unit and sterilisation prep, cleaned between sessions.", specs: [["Chair", "Electric dental chair"], ["Prep", "Sterilisation area"], ["Utilities", "Suction & air"]], equipment: [
      ["Dental Operating Chair", "DC-3102", "Suite 2", "Type", "Electric", "available", 2999],
      ["Operating Light", "OL-2210", "Suite 2", "Type", "LED arm", "available", 1499],
      ["Compressor Unit", "CU-1180", "Prep Room", "Air", "Oil-free", "inuse", 1999],
      ["Suction Unit", "SU-3310", "Chair", "Ports", "Dual suction", "available", 999]] },
    "Physio Studio": { intro: "A physio treatment studio with therapy bays, rehab equipment and space for movement-based sessions.", specs: [["Bays", "Treatment bays"], ["Equipment", "Rehab kit included"], ["Floor", "Non-slip"]], equipment: [
      ["Treatment Couch", "TC-2210", "Bay A", "Type", "Electric", "available", 1799],
      ["Resistance Kit", "RK-1180", "Rehab Zone", "Set", "Bands & weights", "available", 499],
      ["Parallel Bars", "PB-3310", "Rehab Zone", "Length", "3 m", "available", 899],
      ["Exercise Stepper", "ES-1104", "Rehab Zone", "Steps", "Adjustable", "available", 599]] },
    "Diagnostic Lab": { intro: "A diagnostic lab space with bench analysers, sample handling and cold storage for reagents.", specs: [["Benches", "Lab-grade benches"], ["Storage", "Reagent fridge"], ["Power", "UPS-backed"]], equipment: [
      ["Sample Analyser", "SA-2210", "Lab Bench", "Throughput", "60 / hour", "available", 3999],
      ["Centrifuge", "CF-1180", "Lab", "Speed", "6,000 rpm", "available", 1999],
      ["Pharm Refrigerator", "PR-3310", "Cold Zone", "Range", "2–8°C", "available", 2499],
      ["Microscope", "MC-1104", "Lab", "Optics", "1,000×", "maintenance", 1499]] },
    "Day-care Ward": { intro: "Short-stay day-care rooms with monitored beds and a patient lounge, staffed by the front desk team.", specs: [["Beds", "Monitored beds"], ["Stay", "Day-care / short stay"], ["Lounge", "Patient lounge"]], equipment: [
      ["Ward Bed", "WB-2210", "Bay 1", "Type", "3-function", "available", 1999],
      ["Patient Monitor", "PM-0934", "Bay 2", "Channels", "ECG · SpO2", "available", 2499],
      ["IV Stand Set", "IV-1180", "Bay", "Count", "4 stands", "available", 699],
      ["Bedside Cabinet", "BC-3310", "Bay", "Type", "Lockable", "available", 499]] },
    "Recording Studio": { intro: "A sound-treated recording studio for vocals, podcasts and voice-over, with engineers on call by the hour.", specs: [["Treatment", "Acoustic panels"], ["Capacity", "Up to 6 musicians"], ["Includes", "Engineer on call"]], equipment: [
      ["Condenser Microphone Kit", "MC-4102", "Live Room", "Type", "Large diaphragm", "available", 1499],
      ["Acoustic Panel Set", "AP-2240", "Live Room", "Coverage", "Full walls", "available", 1999],
      ["Audio Interface · 8ch", "AI-3310", "Control Room", "Channels", "8 in / 8 out", "inuse", 1799],
      ["Headphone Amp", "HP-1108", "Booth", "Outputs", "4-way", "available", 799]] },
    "Photo Studio": { intro: "A daylight photo studio with seamless backdrop, lighting grid area and styling corner for shoots.", specs: [["Floor", "Seamless cyc wall"], ["Light", "Daylight + strobes"], ["Capacity", "Crew of 8"]], equipment: [
      ["3-Point Lighting Kit", "LT-2210", "Floor A", "Output", "5600K daylight", "available", 699],
      ["Seamless Backdrop", "SB-3310", "Floor B", "Rolls", "3 colours", "available", 699],
      ["Tether Station", "TS-1180", "Pit", "Transfer", "USB-C tether", "available", 499],
      ["Grip & Stand Set", "GG-1104", "Floor Set", "Type", "Grip kit", "available", 599]] },
    "Video Shoot Floor": { intro: "A large shoot floor for video, streaming and product shoots, with grid lighting and a green-ready wall.", specs: [["Floor", "Large open floor"], ["Grid", "Ceiling lighting grid"], ["Power", "3-phase backup"]], equipment: [
      ["Cinema Camera", "CC-2210", "Floor A", "Sensor", "Full-frame", "inuse", 2999],
      ["Camera Gimbal", "GP-1180", "Floor A", "Payload", "4.5 Kg", "available", 1799],
      ["Lighting Grid", "LG-3310", "Ceiling", "Mount", "Rigged grid", "available", 2499],
      ["Green Screen Wall", "GS-1104", "Cyc Wall", "Width", "20 ft", "available", 1299]] },
    "Creator Pod": { intro: "A compact creator pod for solo recording and streaming — desk, acoustic treatment and camera-ready corner.", specs: [["Pod", "Solo creator"], ["Treatment", "Acoustic booth"], ["Desk", "Streamer desk"]], equipment: [
      ["Podcast Microphone", "PM-2210", "Pod A", "Type", "USB / XLR", "available", 999],
      ["Ring Light", "RL-1180", "Pod A", "Diameter", "18 inch", "available", 599],
      ["Camera Arm", "CA-3310", "Pod B", "Reach", "1 m", "available", 499],
      ["Acoustic Booth Shell", "AB-1104", "Pod A", "Isolation", "30 dB", "available", 1499]] },
    "Edit Suite": { intro: "A quiet edit suite with colour-accurate monitors, fast storage and review playback for post-production.", specs: [["Seats", "2 editors"], ["Storage", "Fast NAS"], ["Audio", "Nearfield monitors"]], equipment: [
      ["4K Edit Workstation", "EW-5120", "Suite 1", "GPU", "RTX workstation", "available", 2499],
      ["Colour Monitor · 32in", "CM-2210", "Suite 1", "Size", "32 inch 4K", "available", 1999],
      ["NAS Storage", "NS-1180", "Suite", "Capacity", "20 TB", "available", 1499],
      ["Review Speakers", "RS-3310", "Suite 1", "Type", "Nearfield pair", "maintenance", 1299]] },
    "Storage Bay": { intro: "Racked storage bays in a secure warehouse with dock levellers, CCTV and 24×7 access for members.", specs: [["Racking", "High-density racks"], ["Access", "24×7 member access"], ["Security", "CCTV & guards"]], equipment: [
      ["Heavy Duty Forklift", "FL-9042", "Zone B-12", "Capacity", "2.5 Tons", "available", 8000],
      ["Electric Reach Truck", "RT-2108", "Zone D-04", "Max Height", "12.5 Meters", "inuse", 9000],
      ["Dock Leveller", "DL-7710", "Bay A-12", "Cycles", "40 / hour", "available", 3999],
      ["Racking Bay", "RB-1180", "Zone C", "Per bay", "Per pallet", "available", 3499]] },
    "Packing & Dispatch": { intro: "Packing benches and a dispatch desk with dock access, scanners and outbound staging lanes.", specs: [["Benches", "6 packing benches"], ["Dock", "Leveller access"], ["Outbound", "Staging lanes"]], equipment: [
      ["Packing Bench", "PB-2210", "Dispatch", "Benches", "6 stations", "available", 2499],
      ["Taping Machine", "TM-1180", "Pack Line", "Speed", "30 / min", "available", 1499],
      ["Scanner Station", "SS-3310", "Dispatch", "Type", "Handheld", "available", 999],
      ["Pallet Wrapper", "PW-1104", "Wrap Line", "Table", "Turntable", "inuse", 2999]] },
    "Cold Storage": { intro: "Temperature-controlled cold rooms from 8°C down to −18°C with monitored zones and insulated dock doors.", specs: [["Range", "8°C to −18°C"], ["Monitoring", "24×7 temp alerts"], ["Dock", "Insulated seals"]], equipment: [
      ["Cold Room", "CR-2210", "Cold Zone", "Range", "−18°C to 8°C", "available", 8999],
      ["Blast Freezer", "BF-1180", "Cold Zone", "Capacity", "500 Kg", "inuse", 6999],
      ["Temp Monitor Sensors", "TM-3310", "Cold Zone", "Alerts", "24×7 alerts", "available", 1499],
      ["Insulated Dock Door", "ID-1104", "Bay C", "Seal", "Airtight", "available", 3999]] },
    "Fulfilment Centre": { intro: "A dedicated fulfilment zone with conveyor, pick-to-light aisles and packing lines scaled to your orders.", specs: [["Throughput", "High-volume picks"], ["Systems", "Scanner-verified"], ["Staffing", "Support on request"]], equipment: [
      ["Conveyor Line", "CL-2210", "Centre", "Length", "18 m", "available", 7999],
      ["Pick-to-Light System", "PT-1180", "Aisles", "Zones", "12 zones", "available", 3499],
      ["Carton Sealer", "CS-3310", "Pack Line", "Speed", "20 / min", "available", 2499],
      ["Inventory Scanner", "IS-1104", "Aisles", "Type", "Handheld", "available", 999]] },
    "Virtual Office Address": { intro: "A prestigious business address at this location with nameplate, reception handling and mail safekeeping.", specs: [["Address", "Prime city address"], ["Reception", "Guest handling"], ["Mail", "Secure holding"]], equipment: [
      ["Registered Address", "VA-0011", "Reception", "City", "This location", "available", 999],
      ["Nameplate Listing", "NP-1180", "Lobby", "Mount", "Brass plate", "available", 299],
      ["Registered Office", "RO-3310", "Admin", "Filing", "GST-ready", "available", 1499]] },
    "Mail Handling": { intro: "Mail, parcels and courier handling at reception — scanned to your inbox the same day it arrives.", specs: [["Turnaround", "Same-day scans"], ["Parcels", "Secure lockers"], ["Courier", "Daily pickups"]], equipment: [
      ["Mail Scanning Desk", "MS-3308", "Admin", "Turnaround", "Same day", "available", 499],
      ["Parcel Locker Bank", "PL-1180", "Reception", "Slots", "24 lockers", "available", 799],
      ["Courier Pickup Point", "CP-3310", "Admin", "Schedule", "Daily pickups", "available", 599]] },
    "GST Registration Address": { intro: "A registration-ready address with NOC support and assisted GST filing from our admin team.", specs: [["Use", "GST registration ready"], ["Support", "Filing assistance"], ["Docs", "NOC provided"]], equipment: [
      ["GST Filing Support", "GS-6613", "Admin", "Filing", "Assisted", "available", 1499],
      ["Address Proof & NOC", "AP-1180", "Admin", "Documents", "NOC included", "available", 999],
      ["CA Consultation", "CA-3310", "Admin", "Session", "60 minutes", "available", 1999],
      ["Compliance Calendar", "CC-1104", "Admin", "Reminders", "Monthly", "available", 499]] },
    "Meeting Credits": { intro: "Bundled meeting-room and boardroom hours each month, bookable at reception or through the app team.", specs: [["Includes", "Room credits monthly"], ["Rooms", "Meeting to boardroom"], ["Booking", "Via reception"]], equipment: [
      ["Boardroom Hours Pack", "BH-9901", "Boardroom", "Included", "12 hrs / month", "available", 2999],
      ["Meeting Room Credits", "MR-4412", "Level 2", "Included", "4 hrs / month", "inuse", 1499],
      ["Video Conferencing Bar", "VC-2210", "Suite 1", "Display", "55 inch", "available", 999],
      ["Reception Hosting", "RH-3310", "Lobby", "Service", "Guest welcome", "available", 699]] }
  };
  function subtypeNameFor(cat, name) {
    var list = SUBTYPES[cat] || [];
    if (name && list.some(function (s) { return s[0] === name; })) return name;
    return list[0] ? list[0][0] : null;
  }
  function subtypeDataFor(cat, name) {
    var n = subtypeNameFor(cat, name);
    return n ? SUBTYPE_DATA[n] || null : null;
  }
  function subtypeEquipItems(cat, name) {
    var d = subtypeDataFor(cat, name);
    var catPhoto = { coworking: P_DESKS, clinic: P_CLINIC, studio: P_STUDIO, warehouse: P_WAREHOUSE, virtual: P_GLASS }[cat] || P_DESKS;
    if (d) return d.equipment.map(function (it) { return { name: it[0], id: it[1], zone: it[2], metaL: it[3], metaV: it[4], status: it[5], price: it[6], photo: catPhoto }; });
    var old = (EQUIPMENT[cat] || {}).items || [];
    return old.map(function (it) { return { name: it[0], id: it[1], zone: it[2], metaL: it[3], metaV: it[4], status: it[5], price: 1000, photo: it[7] }; });
  }
  function equipKey(item) { return (curSubtypeName || (curSpace ? curSpace._cat : "workspace")) + "|" + item.name; }
  function equipVariants(item) {
    function round50(n) { return Math.round(n / 50) * 50; }
    return [
      { name: "Standard", desc: item.metaL + " " + item.metaV + " · standard service", price: round50(item.price * 0.75) },
      { name: "Plus", desc: item.metaL + " " + item.metaV + " · priority support", price: item.price, popular: true },
      { name: "Premium", desc: item.metaL + " "+ item.metaV + " · dedicated priority", price: round50(item.price * 1.45) }
    ];
  }
  function equipChosenList() {
    if (!curSpace) return [];
    return subtypeEquipItems(curSpace._cat, curSubtypeName).filter(function (it) { return selectedEquip.has(equipKey(it)); }).map(function (it) {
      var v = selectedEquip.get(equipKey(it));
      return { name: it.name + " — " + v.name, price: v.price };
    });
  }
  function equipRowsHtml() {
    if (!curSpace) return "";
    var subName = subtypeNameFor(curSpace._cat, curSubtypeName);
    var rows = subtypeEquipItems(curSpace._cat, curSubtypeName).map(function (it) {
      var v = selectedEquip.get(equipKey(it));
      var dis = it.status !== "available";
      var statusTxt = it.status === "inuse" ? "Currently in use" : it.status === "maintenance" ? "In repair" : (v ? "1 selected — " + v.name : "No selected");
      return `<button type="button" class="addon-group-row${v ? " active" : ""}" data-equipopen="${it.name}" aria-pressed="${!!v}"${dis ? " disabled" : ""}>
        <span class="addon-icon">${ICON_GEAR}</span>
        <span class="addon-group-main"><strong>${it.name}</strong><small>${statusTxt}</small></span>
        <span class="addon-group-btn">${dis ? "Unavailable" : (v ? "Change" : "Add")}</span>
      </button>`;
    }).join("");
    return '<div class="bill-sec-label">For your ' + subName + "</div>" + rows;
  }

  /* Booking page v3: duration pills + step anchors */
  $$("[data-dur]").forEach(function (b) {
    b.addEventListener("click", function () {
      $("#dDuration").value = b.dataset.dur;
      updateTotal();
    });
  });
  $$("[data-bookscroll]").forEach(function (b) {
    b.addEventListener("click", function () { scrollToEl(b.dataset.bookscroll); });
  });

  /* ---------- space detail tabs: Gallery / Equipment / Reviews / Location ----------
     Information structure follows the supplied reference screens (About, Gallery,
     Equipment, Reviews, Location) rendered in WorkNest's own design, with data
     per place/category from this app's space data. */
  var PROPERTY_EXTRA = {
    "sohna-road": { furnishing: "Fully furnished, plug and play", hours: "24x7 for members", parking: "Two-wheeler included, four-wheeler on request" },
    "connaught-place": { furnishing: "Fully furnished, plug and play", hours: "24x7 for members", parking: "Paid parking in the same complex" },
    "hitec-city": { furnishing: "Fully furnished, plug and play", hours: "24x7 for members", parking: "Two-wheeler included, four-wheeler on request" },
    "golf-course-road": { furnishing: "Fully furnished, premium finish", hours: "24x7 for members", parking: "Valet parking included for suites" },
    "koramangala-bengaluru": { furnishing: "Fully furnished, plug and play", hours: "24x7 for members", parking: "Two-wheeler parking at the door" },
    "bkc-mumbai": { furnishing: "Fully furnished, premium finish", hours: "8 AM to 10 PM, cabins 24x7", parking: "Paid parking in the same complex" },
    "hinjewadi-pune": { furnishing: "Fully furnished, plug and play", hours: "24x7 for members", parking: "Two-wheeler included, four-wheeler on request" }
  };
  var GALLERY_CATS = {
    coworking: [["Main floor", "Interior"], ["Focus lounge", "Lounge"], ["Meeting suite", "Workspace"], ["Café corner", "Lounge"], ["Phone booths", "Workspace"], ["Evening view", "Exterior"]],
    clinic: [["Reception & lounge", "Interior"], ["Consultation suite", "Workspace"], ["Treatment rooms", "Interior"], ["Patient waiting", "Lounge"], ["Building entrance", "Exterior"], ["Prep & sterilisation", "Workspace"]],
    studio: [["Live room", "Workspace"], ["Shoot floor", "Interior"], ["Control room", "Workspace"], ["Green room", "Lounge"], ["Studio entrance", "Exterior"], ["Edit suite", "Interior"]],
    warehouse: [["Main warehouse floor", "Interior"], ["High-density racking", "Workspace"], ["Loading bay", "Exterior"], ["Packing area", "Workspace"], ["Cold storage zone", "Interior"], ["Dispatch yard", "Exterior"]],
    virtual: [["Reception desk", "Interior"], ["Business lounge", "Lounge"], ["Meeting rooms", "Workspace"], ["Mail handling desk", "Workspace"], ["Building facade", "Exterior"], ["Day offices", "Interior"]]
  };
  /* Equipment items: [name, id, zone, metaLabel, metaValue, status, filter, photo] */
  var EQUIPMENT = {
    warehouse: { filters: ["Lifting", "Moving", "Packing"], items: [
      ["Heavy Duty Forklift", "FL-9042", "Zone B-12", "Capacity", "2.5 Tons", "available", "Lifting", P_WAREHOUSE],
      ["Electric Reach Truck", "RT-2108", "Zone D-04", "Max Height", "12.5 Meters", "inuse", "Lifting", P_WAREHOUSE],
      ["Electric Pallet Jack", "PJ-5521", "Zone A-01", "Drive Type", "Electric", "available", "Moving", P_DESKS],
      ["Precision Scanner V3", "SC-0021", "Tech Hub", "Issue", "Laser Cal.", "maintenance", "Packing", P_LOUNGE],
      ["Ergo-Flow Hand Truck", "HT-1102", "Zone C-05", "Load Rating", "350 Kg", "available", "Moving", P_CAFE],
      ["Dock Leveller", "DL-7710", "Bay A-12", "Cycles", "40 / hour", "available", "Packing", P_WAREHOUSE]
    ]},
    clinic: { filters: ["Consultation", "Diagnostics", "Care"], items: [
      ["Dental Operating Chair", "DC-3102", "Suite 2", "Type", "Electric", "available", "Consultation", P_CLINIC],
      ["Ultrasound Unit", "US-1180", "Imaging", "Probe", "Convex 3.5 MHz", "available", "Diagnostics", P_CLINIC],
      ["Autoclave Sterilizer", "ST-0455", "Prep Room", "Cycle", "134°C · 18 min", "inuse", "Care", P_BOARD],
      ["Examination Couch", "EC-2207", "Consult 1", "Height", "Adjustable", "available", "Consultation", P_LOUNGE],
      ["Patient Monitor", "PM-0934", "Ward Bay", "Channels", "ECG · SpO2", "available", "Care", P_GLASS],
      ["ECG Machine", "EC-6610", "Diagnostics", "Leads", "12-Lead", "maintenance", "Diagnostics", P_DESKS]
    ]},
    studio: { filters: ["Recording", "Shoot", "Edit"], items: [
      ["Condenser Microphone Kit", "MC-4102", "Live Room", "Type", "Large diaphragm", "available", "Recording", P_STUDIO],
      ["3-Point Lighting Kit", "LT-2210", "Floor A", "Output", "5600K daylight", "available", "Shoot", P_STUDIO],
      ["Camera Gimbal Pro", "CG-7781", "Floor A", "Payload", "4.5 Kg", "inuse", "Shoot", P_TEAM],
      ["Acoustic Panel Set", "AP-0933", "Live Room", "Coverage", "12 panels", "available", "Recording", P_STUDIO],
      ["4K Edit Workstation", "EW-5120", "Edit Suite", "GPU", "RTX workstation", "available", "Edit", P_DESKS],
      ["Teleprompter Rig", "TP-1845", "Studio Hero", "Display", "15 inch", "maintenance", "Shoot", P_CAFE]
    ]},
    coworking: { filters: ["Meeting", "Desk", "AV"], items: [
      ["Video Meeting Bar", "VB-3301", "Suite 1", "Display", "86 inch 4K", "available", "AV", P_BOARD],
      ["Standing Desk Frame", "SD-2214", "Focus Floor", "Height", "Electric", "available", "Desk", P_DESKS],
      ["Phone Booth Pod", "PB-1109", "Level 3", "Capacity", "1 person", "inuse", "Meeting", P_LOUNGE],
      ["Print & Scan Station", "PS-7740", "Café Desk", "Speed", "40 ppm", "available", "Desk", P_CAFE],
      ["Conference Speakerphone", "CS-5520", "Boardroom", "Range", "8 m", "available", "AV", P_GLASS],
      ["Ergonomic Chair Fleet", "EC-9012", "Hot Desk Zone", "Count", "20 chairs", "available", "Desk", P_TEAM]
    ]},
    virtual: { filters: ["Address", "Mail", "Meetings"], items: [
      ["Registered Business Address", "VA-0011", "Reception", "City", "This location", "available", "Address", P_GLASS],
      ["Mail Scanning Desk", "MS-3308", "Admin", "Turnaround", "Same day", "available", "Mail", P_LOUNGE],
      ["Call Answering Line", "CA-2210", "Admin", "Hours", "8 AM – 10 PM", "available", "Mail", P_DESKS],
      ["Meeting Room Credits", "MR-4412", "Level 2", "Included", "4 hrs / month", "inuse", "Meetings", P_BOARD],
      ["GST Registration Support", "GS-6613", "Admin", "Filing", "Assisted", "available", "Address", P_CAFE],
      ["Boardroom Hours Pack", "BH-9901", "Boardroom", "Included", "12 hrs / month", "available", "Meetings", P_GLASS]
    ]}
  };
  var REVIEWS_POOL = [
    { name: "James D.", role: "Logistics Manager", stars: 5, when: "2w ago", helpful: 14, photos: false, verified: true, text: "Turnaround is exceptional. We saw a real jump in dispatch speed after moving in, and the facility is immaculate — cleanliness and organisation are obvious everywhere." },
    { name: "Sarah M.", role: "Supply Chain Director", stars: 5, when: "1m ago", helpful: 8, photos: true, verified: true, text: "Solid overall. Security features and tracking are top-notch, and cleanliness is well maintained throughout." },
    { name: "Ananya S.", role: "Founder", stars: 5, when: "3w ago", helpful: 11, photos: true, verified: true, text: "We scaled from hot desks to a private suite without signing a long lease. Meeting rooms, coffee and Wi-Fi just work, every single day." },
    { name: "Rohit K.", role: "Clinic Director", stars: 4, when: "1m ago", helpful: 5, photos: false, verified: true, text: "Consultation rooms and patient lounge were ready on day one. Reception is warm and the space feels calm for patients." },
    { name: "Priya N.", role: "Creator & Podcast Host", stars: 5, when: "2m ago", helpful: 9, photos: false, verified: true, text: "Sound-treated rooms, engineers on call, and recordings sound broadcast-ready. It pays for itself." },
    { name: "Marcus L.", role: "Product Lead", stars: 4, when: "2m ago", helpful: 3, photos: true, verified: false, text: "Great day-pass flexibility — I only pay for days I come in. Peak hours can get busy near the café, but pods solve calls." },
    { name: "Elena R.", role: "Remote Team Lead", stars: 5, when: "3m ago", helpful: 7, photos: false, verified: true, text: "It is my office, my meeting room and my community in one place. Admin staff handle guests and parcels so I can focus." },
    { name: "Arjun M.", role: "CEO", stars: 5, when: "4m ago", helpful: 12, photos: false, verified: true, text: "Grew floor by floor with the team. Support actually picks up the phone, and nothing breaks for long." }
  ];
  var REVIEW_AGE_DAYS = [14, 30, 21, 30, 60, 60, 90, 120];
  REVIEWS_POOL.forEach(function (r, i) { r.daysAgo = REVIEW_AGE_DAYS[i] || 30; });
  var ICON_BUS = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 16V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10M4 16h16M4 11h16" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8" cy="19" r="1.6" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="19" r="1.6" stroke="currentColor" stroke-width="1.6"/></svg>';
  var ICON_CLOCK = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_THUMB = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 21V11M7 11l4.5-7c1.8 0 3 1.2 3 3l-.8 3.5H20a1 1 0 0 1 1 1.2l-1 7a2 2 0 0 1-2 1.6H7Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var curGallery = [], galFilter = "All", galQuery = "";
  var eqFilter = "All", eqQuery = "", reservedEq = new Set();
  var revFilter = "recent", customReviews = [], helpfulSet = new Set();
  var REVIEWS_KEY = "worknest_reviews_v1";
  var lbIndex = 0;
  function loadReviewStore() {
    try {
      var raw = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "null");
      if (!raw) return;
      if (Array.isArray(raw.reviews)) {
        customReviews = raw.reviews.filter(function (r) {
          return r && r.spaceId && r.text;
        }).map(function (r) {
          var n = {};
          for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) n[k] = r[k];
          n.stars = Math.min(5, Math.max(1, Math.round(+n.stars || 5)));
          return n;
        });
      }
      if (Array.isArray(raw.helpful)) helpfulSet = new Set(raw.helpful);
    } catch (e) { /* storage unavailable */ }
  }
  function saveReviewStore() {
    try {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify({
        reviews: customReviews,
        helpful: Array.from(helpfulSet)
      }));
    } catch (e) { /* storage unavailable */ }
  }
  loadReviewStore();

  function starString(n) {
    var s = "";
    for (var i = 0; i < 5; i++) s += i < n ? "★" : "☆";
    return s;
  }
  function setDetailTab(name, scroll) {
    $$("[data-detailtab]").forEach(function (b) { b.classList.toggle("active", b.dataset.detailtab === name); });
    $$("[data-detailpanel]").forEach(function (p) { p.hidden = p.dataset.detailpanel !== name; });
    var activeTab = $("[data-detailtab].active");
    if (activeTab && activeTab.scrollIntoView) {
      try { activeTab.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); } catch (e) { activeTab.scrollIntoView(false); }
    }
    if (scroll !== false) {
      var tabs = $("#detailTabs");
      if (tabs) tabs.scrollIntoView({ block: "start" });
    }
  }
  $$("[data-detailtab]").forEach(function (b) {
    b.addEventListener("click", function () { setDetailTab(b.dataset.detailtab); });
  });
  $("#bookBarBtn").addEventListener("click", function () { openBooking(); });

  /* Gallery tab + lightbox */
  function galleryItems() {
    var caps = GALLERY_CATS[curSpace._cat] || GALLERY_CATS.coworking;
    if (curSubtypeName) caps = [[curSubtypeName + " — main space", "Workspace"]].concat(caps.slice(1));
    return curSpace.gallery.map(function (g, i) {
      var c = caps[i % caps.length];
      return { src: g, caption: c[0], tag: c[1], idx: i };
    });
  }
  function renderGallery() {
    var items = galleryItems().filter(function (it) {
      var okTag = galFilter === "All" || it.tag === galFilter;
      var okQuery = !galQuery || it.caption.toLowerCase().indexOf(galQuery) > -1;
      return okTag && okQuery;
    });
    $("#galGrid").innerHTML = items.map(function (it) {
      return `<button type="button" class="gal-item" data-galindex="${it.idx}" aria-label="Open photo: ${it.caption}">
        <img src="${img(it.src, 600)}" alt="${it.caption}" />
        <span class="gal-cap"><small>${it.tag}</small>${it.caption}</span>
      </button>`;
    }).join("");
    $("#galEmpty").hidden = items.length > 0;
  }
  function lbUpdate() {
    var items = galleryItems();
    if (!items.length) return;
    lbIndex = ((lbIndex % items.length) + items.length) % items.length;
    var it = items[lbIndex];
    $("#lbImg").src = img(it.src, 1000);
    $("#lbImg").alt = it.caption;
    $("#lbCaption").textContent = it.caption;
    $("#lbCounter").textContent = (lbIndex + 1) + " / " + items.length;
    $$(".lb-thumb").forEach(function (t, i) { t.classList.toggle("active", i === lbIndex); });
  }
  function openLightbox(i) {
    lbIndex = i;
    $("#lbThumbs").innerHTML = galleryItems().map(function (it, idx) {
      return `<button type="button" class="lb-thumb" data-lb="${idx}" aria-label="Show photo ${idx + 1}: ${it.caption}"><img src="${img(it.src, 300)}" alt="" /></button>`;
    }).join("");
    lbUpdate();
    openModal($("#galleryLightbox"));
  }
  $("#galGrid").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-galindex]") : null;
    if (b) openLightbox(+b.dataset.galindex);
  });
  $("#galSearch").addEventListener("input", function () { galQuery = this.value.trim().toLowerCase(); renderGallery(); });
  $$("[data-galfilter]").forEach(function (b) {
    b.addEventListener("click", function () {
      galFilter = b.dataset.galfilter;
      $$("[data-galfilter]").forEach(function (x) { x.classList.toggle("active", x === b); });
      renderGallery();
    });
  });
  $("#lbPrev").addEventListener("click", function () { lbIndex--; lbUpdate(); });
  $("#lbNext").addEventListener("click", function () { lbIndex++; lbUpdate(); });
  $("#lbThumbs").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-lb]") : null;
    if (b) { lbIndex = +b.dataset.lb; lbUpdate(); }
  });

  /* Equipment tab */
  function renderEqChips() { $("#eqChips").innerHTML = ""; }
  function renderEquipment() {
    var subName = subtypeNameFor(curSpace._cat, curSubtypeName);
    var intro = $("#eqIntro");
    if (intro) intro.textContent = "Equipment for " + subName + " at " + curSpace.name + " — add any item and it joins your booking bill.";
    var statusText = { available: "Available", inuse: "In use", maintenance: "Maintenance" };
    var items = subtypeEquipItems(curSpace._cat, curSubtypeName).filter(function (it) {
      var hay = (it.name + " " + it.id + " " + it.zone).toLowerCase();
      return !eqQuery || hay.indexOf(eqQuery) > -1;
    });
    $("#eqList").innerHTML = items.map(function (it) {
      var key = equipKey(it);
      var sel = selectedEquip.get(key);
      var btn = it.status === "available"
        ? `<button type="button" class="eq-btn${sel ? " reserved" : ""}" data-equipadd="${it.name}" aria-pressed="${!!sel}">${sel ? "Change" : "Add"}</button>`
        : `<button type="button" class="eq-btn" disabled>${it.status === "inuse" ? "Currently busy" : "In repair"}</button>`;
      return `<article class="eq-card">
        <img src="${img(it.photo, 400)}" alt="" />
        <span class="eq-body">
          <span class="eq-top"><span class="eq-name">${it.name}</span><span class="eq-status ${it.status}">${statusText[it.status]}</span></span>
          <span class="eq-id">ID: ${it.id} · ${it.zone}</span>
          <span class="eq-foot"><span class="eq-meta-text">${it.metaL} ${it.metaV} · <strong>${fmt(it.price)}/month</strong></span>${btn}</span>
        </span>
      </article>`;
    }).join("");
    $("#eqEmpty").hidden = items.length > 0;
  }
  $("#eqSearch").addEventListener("input", function () { eqQuery = this.value.trim().toLowerCase(); renderEquipment(); });
  $("#eqList").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-equipadd]") : null;
    if (b) openEquipSheet(b.dataset.equipadd);
  });

  /* Reviews tab */
  function visibleCustomReviews() {
    if (!curSpace) return [];
    return customReviews.filter(function (r) {
      if (!r || r.spaceId !== curSpace.id) return false;
      if (curSubtypeName && r.subtype && r.subtype !== curSubtypeName) return false;
      return true;
    });
  }
  function reviewTotalCount() {
    if (!curSpace) return 0;
    return curSpace.reviews + visibleCustomReviews().length;
  }
  function reviewTime(r) {
    if (r.at) return r.at;
    return Date.now() - ((r.daysAgo || 0) * 86400000);
  }
  function timeAgo(ts) {
    var diff = Math.max(0, Date.now() - ts);
    var mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + "m ago";
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + "h ago";
    var days = Math.floor(hrs / 24);
    if (days < 7) return days + "d ago";
    if (days < 30) return Math.floor(days / 7) + "w ago";
    if (days < 365) return Math.floor(days / 30) + "mo ago";
    return Math.floor(days / 365) + "y ago";
  }
  function reviewsForCurrent() {
    var subList = SUBTYPES[curSpace._cat] || [];
    var subIdx = 0;
    for (var sI = 0; sI < subList.length; sI++) if (subList[sI][0] === curSubtypeName) subIdx = sI;
    var offset = SPACES.indexOf(curSpace) + subIdx;
    var pool = [];
    for (var i = 0; i < 4; i++) {
      var baseIdx = (offset + i) % REVIEWS_POOL.length;
      var base = REVIEWS_POOL[baseIdx];
      var copy = {};
      for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k)) copy[k] = base[k];
      copy.key = "pool-" + curSpace.id + "-" + baseIdx;
      pool.push(copy);
    }
    return visibleCustomReviews().concat(pool);
  }
  function renderReviews() {
    var rating = curSpace.rating;
    var customs = visibleCustomReviews();
    var total = curSpace.reviews + customs.length;
    var avg = total ? ((rating * curSpace.reviews) + customs.reduce(function (s, r) { return s + (+r.stars || 0); }, 0)) / total : rating;
    $("#revBig").textContent = avg.toFixed(1);
    $("#revStars").textContent = starString(Math.round(avg));
    $("#revCount").textContent = total + " reviews";
    var dReviewsEl = $("#dReviews");
    if (dReviewsEl) dReviewsEl.textContent = total + " reviews";
    var five = Math.max(35, Math.min(86, Math.round((rating - 3.7) * 62)));
    var four = Math.round((100 - five) * 0.6);
    var three = Math.round((100 - five - four) * 0.55);
    var two = Math.round((100 - five - four - three) * 0.6);
    var one = Math.max(0, 100 - five - four - three - two);
    var basePct = { 5: five, 4: four, 3: three, 2: two, 1: one };
    var counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    var assigned = 0;
    [4, 3, 2, 1].forEach(function (star) {
      counts[star] = Math.round(curSpace.reviews * basePct[star] / 100);
      assigned += counts[star];
    });
    counts[5] = Math.max(0, curSpace.reviews - assigned);
    customs.forEach(function (r) {
      var star = Math.min(5, Math.max(1, Math.round(+r.stars || 5)));
      counts[star]++;
    });
    var dist = [5, 4, 3, 2, 1].map(function (star) {
      return [star, total ? Math.round(counts[star] / total * 100) : 0];
    });
    $("#revDist").innerHTML = dist.map(function (d) {
      return `<div class="dist-row"><span>${d[0]}</span><span class="dist-bar"><span class="dist-fill" style="display:block;width:${d[1]}%"></span></span><span>${d[1]}%</span></div>`;
    }).join("");
    var list = reviewsForCurrent();
    if (revFilter === "highest") {
      list = list.slice().sort(function (a, b) { return b.stars - a.stars || b.helpful - a.helpful; });
    } else {
      list = list.slice().sort(function (a, b) { return reviewTime(b) - reviewTime(a) || b.helpful - a.helpful; });
    }
    if (revFilter === "photos") list = list.filter(function (r) { return r.photos; });
    $("#revList").innerHTML = list.map(function (r) {
      var key = r.key || ("review-" + r.name + "-" + r.stars);
      var helpfulCount = (+r.helpful || 0) + (helpfulSet.has(key) ? 1 : 0);
      var photos = r.photos ? `<span class="rev-photos"><img src="${img(curSpace.gallery[1 % curSpace.gallery.length], 400)}" alt="" /><img src="${img(curSpace.gallery[2 % curSpace.gallery.length], 400)}" alt="" /></span>` : "";
      var customBadge = key.indexOf("custom-") === 0 ? '<span class="rev-you">Your review</span>' : "";
      return `<article class="rev-card">
        <div class="rev-head">
          <span class="rev-avatar" aria-hidden="true">${r.name.trim().charAt(0).toUpperCase()}</span>
          <span class="rev-who"><span class="rev-name">${r.name}${r.verified ? '<span class="rev-verified">Verified</span>' : ""}${customBadge}</span><span class="rev-role">${r.role}</span></span>
          <span class="rev-when">${r.at ? timeAgo(r.at) : (r.when || "Recently")}</span>
        </div>
        <div class="rev-card-stars" aria-label="${r.stars} out of 5 stars">${starString(r.stars)}</div>
        <p class="rev-text">${r.text}</p>
        ${photos}
        <div class="rev-actions">
          <button type="button" class="rev-helpful${helpfulSet.has(key) ? " on" : ""}" data-helpful="${key}" aria-pressed="${helpfulSet.has(key)}">${ICON_THUMB}Helpful (${helpfulCount})</button>
          <button type="button" class="rev-report" data-report="1">Report</button>
        </div>
      </article>`;
    }).join("") || '<p class="gal-empty">' + (revFilter === "photos" ? "No reviews with photos yet for this space." : "No reviews yet for this space.") + "</p>";
  }
  $$("[data-revfilter]").forEach(function (b) {
    b.addEventListener("click", function () {
      revFilter = b.dataset.revfilter;
      $$("[data-revfilter]").forEach(function (x) { x.classList.toggle("active", x === b); });
      renderReviews();
    });
  });
  $("#revList").addEventListener("click", function (e) {
    var h = e.target.closest ? e.target.closest("[data-helpful]") : null;
    var rep = e.target.closest ? e.target.closest("[data-report]") : null;
    if (h) {
      var key = h.dataset.helpful;
      if (helpfulSet.has(key)) helpfulSet.delete(key); else helpfulSet.add(key);
      saveReviewStore();
      renderReviews();
    } else if (rep) {
      toast("Thanks — our team will review this post.");
    }
  });
  $("#writeReviewBtn").addEventListener("click", function () {
    var wrap = $("#reviewFormWrap");
    var showForm = wrap.hidden;
    wrap.hidden = !showForm;
    this.textContent = showForm ? "Close review form" : "Write a review";
    $("#revError").textContent = "";
    if (showForm) {
      $("#revChar").textContent = $("#revText").value.length + " / 600";
      $("#revName").focus();
    }
  });
  $("#revText").addEventListener("input", function () {
    $("#revChar").textContent = this.value.length + " / 600";
    $("#revError").textContent = "";
  });
  $("#revName").addEventListener("input", function () { $("#revError").textContent = ""; });
  $("#revStarsSel").addEventListener("change", function () { $("#revError").textContent = ""; });
  $("#revSubmit").addEventListener("click", function () {
    var name = $("#revName").value.trim();
    var text = $("#revText").value.trim();
    var err = $("#revError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#revName").focus(); return; }
    if (text.length < 8) { err.textContent = "Please write a little more about this space."; $("#revText").focus(); return; }
    err.textContent = "";
    customReviews.unshift({
      key: "custom-" + Date.now(), spaceId: curSpace.id, subtype: curSubtypeName || "",
      name: name, role: "Member", stars: +$("#revStarsSel").value,
      at: Date.now(), when: "Just now", helpful: 0, photos: false, verified: false, text: text
    });
    saveReviewStore();
    $("#revName").value = "";
    $("#revText").value = "";
    $("#revStarsSel").value = "5";
    $("#revChar").textContent = "0 / 600";
    $("#reviewFormWrap").hidden = true;
    $("#writeReviewBtn").textContent = "Write a review";
    renderReviews();
    toast("Thanks — your review is live.");
  });

  /* Location tab */
  function renderLocation() {
    var extra = PROPERTY_EXTRA[curSpace.id] || {};
    var rows = [
      [ICON_BUS, "Getting around", curSpace.area + " — metro, bus & cabs nearby. Use Directions for live routes."],
      [ICON_CLOCK, "Working hours", extra.hours || "24x7 for members"],
      [ICON_CAR, "Parking", extra.parking || "Available on request"]
    ];
    $("#locRows").innerHTML = rows.map(function (r) {
      return `<div class="near-row" style="cursor:default"><span class="near-ic">${r[0]}</span><span><strong>${r[1]}</strong><small>${r[2]}</small></span></div>`;
    }).join("");
    var nearby = SPACES.filter(function (sp) { return sp.id !== curSpace.id; }).map(function (sp) {
      return { sp: sp, km: haversineKm(curSpace.lat, curSpace.lng, sp.lat, sp.lng) };
    }).sort(function (a, b) { return a.km - b.km; }).slice(0, 3);
    $("#locNearby").innerHTML = nearby.map(function (n) {
      var dist = n.km < 1 ? "Under 1 km" : n.km.toFixed(0) + " km";
      return `<button type="button" class="near-row" data-nearspace="${n.sp.id}"><span class="near-ic">${PIN_SVG}</span><span><strong>${n.sp.name}</strong><small>${n.sp.area}</small></span><span class="near-dist">${dist}</span></button>`;
    }).join("");
  }
  $("#locNearby").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-nearspace]") : null;
    if (!b) return;
    var sp = spaceById(b.dataset.nearspace);
    if (sp) openDetail(sp.id, { cat: sp.cats[0] });
  });

  /* ---------- detail + booking ---------- */
  var curSpace = null, sizeIdx = 0, passIdx = 3, paying = false, configConfirmed = false;
  var detailBackMode = "home";
  var selectedAddons = new Map();
  var TIME_SLOTS = [];
  for (var h = 8; h <= 19; h++) TIME_SLOTS.push((h > 12 ? h - 12 : h) + ":00 " + (h >= 12 ? "PM" : "AM"));
  $("#dTime").innerHTML = TIME_SLOTS.map(function (t) { return "<option>" + t + "</option>"; }).join("");

  function sizesFor(sp, preferredCat, subtypeName) {
    var cat = preferredCat && SIZES[preferredCat] ? preferredCat : sp.cats[0];
    return { cat: cat, sizes: subtypeSizes(cat, subtypeName) };
  }
  function monthlyPrice() { return Math.round(curSpace.price * curSpace._sizes[sizeIdx][2] / 10) * 10; }
  function addonMonthlyTotal() {
    var sum = 0;
    selectedAddons.forEach(function (v) { sum += v.price; });
    selectedEquip.forEach(function (v) { sum += v.price; });
    return sum;
  }
  function totals() {
    var months = +$("#dDuration").value || 1;
    var factor = DURATION_FACTORS[months] || 1;
    var amount = Math.round(monthlyPrice() * factor);
    var addonsAmount = Math.round(addonMonthlyTotal() * factor);
    var discount = couponApplied ? Math.round((amount + addonsAmount) * 0.10) : 0;
    var fee = 500;
    var gst = Math.round((amount + addonsAmount - discount + fee) * 0.18);
    var grossTotal = amount + addonsAmount - discount + fee + gst;
    var walletDeduct = walletOn ? Math.min(1000, grossTotal) : 0;
    return { amount: amount, addonsAmount: addonsAmount, discount: discount, fee: fee, gst: gst, walletDeduct: walletDeduct, grossTotal: grossTotal, total: grossTotal - walletDeduct, months: months };
  }
  function updateTotal() {
    var t = totals();
    $("#billAmount").textContent = fmt(t.amount);
    $("#billFee").textContent = fmt(t.fee);
    $("#billGst").textContent = fmt(t.gst);
    $("#billTotal").textContent = fmt(t.total);
    var barTotalEl = $("#barTotal");
    if (barTotalEl) barTotalEl.textContent = fmt(t.total);
    var discRow = $("#billDiscountRow");
    if (discRow) {
      discRow.hidden = !t.discount;
      $("#billDiscount").textContent = "−" + fmt(t.discount);
    }
    var walRow = $("#billWalletRow");
    if (walRow) {
      walRow.hidden = !t.walletDeduct;
      $("#billWallet").textContent = "−" + fmt(t.walletDeduct);
    }
    var addonLinesEl = $("#billAddonLines");
    if (addonLinesEl) {
      var factorNow = DURATION_FACTORS[t.months] || 1;
      var lineChosen = ADDONS.filter(function (a) { return selectedAddons.has(a.id); }).map(function (a) {
        var v = selectedAddons.get(a.id);
        return { name: a.name + " — " + v.name, price: Math.round(v.price * factorNow) };
      });
      var equipLines = equipChosenList().map(function (c) { return { name: c.name, price: Math.round(c.price * factorNow) }; });
      var allBillLines = lineChosen.concat(equipLines);
      addonLinesEl.innerHTML = allBillLines.length
        ? allBillLines.map(function (c) { return `<div class="bill-row"><span>${c.name}</span><strong>${fmt(c.price)}</strong></div>`; }).join("")
        : `<div class="bill-row"><span>Add-ons</span><strong>₹0</strong></div>`;
    }
    var barPriceEl = $("#bookBarPrice");
    if (barPriceEl) barPriceEl.textContent = fmt(sizePriceFor(curSpace, curSpace._sizes[sizeIdx]).day) + "/day";
    var barLabelEl = $("#bookBarLabel");
    if (barLabelEl) barLabelEl.textContent = sizeIdx === 0 ? "Starting at" : "Selected size";
    var summaryPriceEl = $("#bSummaryPrice");
    if (summaryPriceEl) summaryPriceEl.textContent = fmt(sizePriceFor(curSpace, curSpace._sizes[sizeIdx]).day) + "/day";
    $("#bkSpaceType").textContent = curSpace._sizes[sizeIdx][0];
    $("#bkPassNote").textContent = PASS_NOTES[passIdx] || PASS_NOTES[3];
    var dateText = $("#dDate").value ? new Date($("#dDate").value + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not selected";
    var chosen = ADDONS.filter(function (a) { return selectedAddons.has(a.id); }).map(function (a) { var v = selectedAddons.get(a.id); return { id: a.id, name: a.name + " — " + v.name, price: v.price }; });
    var allChosenNames = chosen.map(function (a) { return a.name; }).concat(equipChosenList().map(function (c) { return c.name; }));
    $("#dTotalNote").textContent = PASSES[passIdx].name + " · from " + dateText + (allChosenNames.length ? " · Add-ons: " + allChosenNames.join(", ") : " · No add-ons selected");
    var btn = $("#dBookBtn");
    btn.textContent = "Review & Pay · " + fmt(t.total);
    var ready = $("#dAgree").checked && !paying;
    btn.disabled = !ready;
    btn.classList.toggle("bk-pay-ready", ready);
    $$(".ws-row").forEach(function (b) {
      var on = +b.dataset.size === sizeIdx;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", String(on));
      var st = $(".ws-state", b);
      if (st) st.textContent = on ? "Selected" : "Select";
    });
    $$(".bk-pass").forEach(function (b, i) { b.classList.toggle("active", i === passIdx); });
    renderConfigRows();
  }
  function renderDetailOptions() {
    var feats = CAT_FEATS[curSpace._cat] || CAT_FEATS.coworking;
    var tags = SIZE_TAGS[curSpace._cat] || SIZE_TAGS.coworking;
    var sizesHtml = curSpace._sizes.map(function (s, i) {
      var p = sizePriceFor(curSpace, s);
      var month = p.month;
      var day = p.day;
      return `<button type="button" class="ws-row ws-card${i === sizeIdx ? " selected" : ""}" data-size="${i}" aria-pressed="${i === sizeIdx}">
        <span class="ws-card-imgwrap"><img src="${img(curSpace.gallery[i % curSpace.gallery.length], 500)}" alt="" /><span class="ws-state">${i === sizeIdx ? "Selected" : "Select"}</span></span>
        <span class="ws-main">
          <span class="ws-title-row"><strong>${s[0]}</strong></span>
          <span class="ws-cap">${s[1]}</span>
          <span class="ws-pills"><span class="ws-pill ok">Available</span><span class="ws-pill tag">${tags[i] || "Flexible plan"}</span></span>
          <span class="ws-foot"><span class="ws-price">${fmt(day)}<small>/day</small></span><span class="ws-permonth">${fmt(month)}/month</span></span>
        </span>
      </button>`;
    }).join("");
    var dSizesEl = $("#dSizes");
    if (dSizesEl) dSizesEl.innerHTML = sizesHtml;
    var bSizesEl = $("#bSizes");
    if (bSizesEl) bSizesEl.innerHTML = sizesHtml;
    $$(".ws-row").forEach(function (b) { b.addEventListener("click", function () { sizeIdx = +b.dataset.size; updateTotal(); }); });
    $("#dPasses").innerHTML = PASSES.map(function (p, i) {
      return `<button type="button" class="bk-pass" data-pass="${i}" aria-label="${p.name}"><strong>${p.short}</strong><small>${p.unit}</small></button>`;
    }).join("");
    $$(".bk-pass").forEach(function (b) { b.addEventListener("click", function () { passIdx = +b.dataset.pass; updateTotal(); }); });
    renderAddons();
  }
  function haversineKm(aLat, aLng, bLat, bLng) {
    var R = 6371, dLat = (bLat - aLat) * Math.PI / 180, dLng = (bLng - aLng) * Math.PI / 180;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(aLat * Math.PI / 180) * Math.cos(bLat * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }
  function renderSimilar() {
    var others = SPACES.filter(function (sp) { return sp.id !== curSpace.id; });
    others.sort(function (a, b) {
      var aSame = a.cats.indexOf(curSpace._cat) > -1 ? 0 : 1;
      var bSame = b.cats.indexOf(curSpace._cat) > -1 ? 0 : 1;
      return aSame - bSame;
    });
    $("#dSimilar").innerHTML = others.map(function (sp) {
      var km = haversineKm(curSpace.lat, curSpace.lng, sp.lat, sp.lng);
      var dist = km < 1 ? "Under 1 km away" : km.toFixed(0) + " km away";
      var day = Math.max(10, Math.round(sp.price / 22 / 10) * 10);
      return `<button type="button" class="similar-card" data-similar="${sp.id}" aria-label="View ${sp.name}">
        <img src="${img(sp.img, 500)}" alt="" />
        <span class="similar-body"><h3>${sp.name}</h3><p>★ ${sp.rating.toFixed(1)} · ${dist}</p><p><strong>${fmt(day)}</strong>/day</p></span>
      </button>`;
    }).join("");
    $$("[data-similar]").forEach(function (b) {
      b.addEventListener("click", function () { openDetail(b.dataset.similar, { cat: curSpace._cat }); });
    });
  }
  function openDetail(id, opts) {
    opts = opts || {};
    curSpace = SPACES.find(function (sp) { return sp.id === id; }) || SPACES[0];
    var sized = sizesFor(curSpace, opts.cat, opts.subtypeName);
    curSpace._sizes = sized.sizes;
    curSpace._cat = sized.cat;
    detailBackMode = opts.backTo === "options" ? "options" : "home";
    var reqSize = parseInt(opts.sizeIdx, 10);
    sizeIdx = reqSize >= 0 && reqSize < curSpace._sizes.length ? reqSize : 0;
    selectedAddons = new Map();
    curSubtypeName = opts.subtypeName || null;
    selectedEquip = new Map();
    passIdx = 3;
    if (opts.passName) {
      var pi = PASSES.findIndex(function (p) { return p.name === opts.passName; });
      if (pi >= 0) passIdx = pi;
    }
    var g = curSpace.gallery;
    curGallery = g;
    $("#dHeroImg").src = img(g[0], 1200);
    $("#dHeroImg").alt = curSpace.name;
    $("#dHeroCat").textContent = opts.subtypeName || CAT_LABELS[curSpace._cat] || "Coworking";
    $("#dHeroRate").innerHTML = '<span class="star">★</span> ' + curSpace.rating.toFixed(1);
    $("#dHeroTag").textContent = curSpace.tags[0];
    galFilter = "All"; galQuery = ""; $("#galSearch").value = "";
    $$("[data-galfilter]").forEach(function (x) { x.classList.toggle("active", x.dataset.galfilter === "All"); });
    eqFilter = "All"; eqQuery = ""; $("#eqSearch").value = "";
    renderEqChips();
    renderGallery();
    renderEquipment();
    renderReviews();
    renderLocation();
    setDetailTab("about", false);
    $("#bookBarPrice").textContent = fmt(dayPrice(curSpace)) + "/day";
    var extra = PROPERTY_EXTRA[curSpace.id] || {};
    var specRows = [
      ["Floors", curSpace.facts.floors],
      ["Furnishing", extra.furnishing || "Fully furnished, plug and play"],
      ["Available from", curSpace.facts.avail],
      ["Lease terms", curSpace.facts.lease],
      ["Working hours", extra.hours || "24x7 for members"],
      ["Parking", extra.parking || "Available on request"]
    ];
    var subSpecs = subtypeDataFor(curSpace._cat, opts.subtypeName);
    if (subSpecs && subSpecs.specs) specRows = specRows.concat(subSpecs.specs);
    $("#dSpecs").innerHTML = specRows.map(function (r) {
      return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>";
    }).join("");
    $("#dName").textContent = curSpace.name;
    $("#dRate").textContent = curSpace.rating.toFixed(1);
    $("#dReviews").textContent = reviewTotalCount() + " reviews";
    $("#dArea").textContent = curSpace.area;
    $("#dTags").innerHTML = curSpace.tags.map(function (t) { return '<span class="tag-pill">' + t + "</span>"; }).join("");
    var subData = subtypeDataFor(curSpace._cat, opts.subtypeName);
    $("#dDesc").textContent = subData ? subData.intro + " " + curSpace.desc1 : curSpace.desc1;
    $("#dDesc2").textContent = curSpace.desc2;
    $("#dAddrName").textContent = curSpace.area;
    $("#dAddrSub").textContent = curSpace.tags[0] + ". Exact location on the map below.";
    $("#dQuickFacts").innerHTML = [["Floors", curSpace.facts.floors], ["Available from", curSpace.facts.avail], ["Lease terms", curSpace.facts.lease]].map(function (f) {
      return "<li><span>" + f[0] + "</span><strong>" + f[1] + "</strong></li>";
    }).join("");
    $("#dAmenities").innerHTML = curSpace.amenities.slice(0, 6).map(function (a) {
      return "<li>" + AMENITY_ICON + "<span>" + a + "</span></li>";
    }).join("");
    var dLat = 0.035, dLng = 0.055;
    $("#dMapFrame").src = "https://www.openstreetmap.org/export/embed.html?bbox=" + (curSpace.lng - dLng) + "%2C" + (curSpace.lat - dLat) + "%2C" + (curSpace.lng + dLng) + "%2C" + (curSpace.lat + dLat) + "&layer=mapnik&marker=" + curSpace.lat + "%2C" + curSpace.lng;
    $("#dMapTitle").textContent = curSpace.name;
    $("#dAddrSub2").textContent = curSpace.area;
    $("#dDirections").href = "https://www.google.com/maps/search/?api=1&query=" + curSpace.lat + "," + curSpace.lng;

    var ctx = $("#dSearchContext");
    if (opts.searchCtx) {
      ctx.hidden = false;
      $("#dSearchContextText").textContent = opts.searchCtx.space + " · " + opts.searchCtx.city + " · " + opts.searchCtx.pass;
    } else if (opts.subtypeName) {
      ctx.hidden = false;
      $("#dSearchContextText").textContent = opts.subtypeName + " · " + curSpace.area;
    } else {
      ctx.hidden = true;
    }

    $("#dDate").value = new Date().toISOString().slice(0, 10);
    $("#dTime").value = "9:00 AM";
    $("#dDuration").value = "1";
    $("#dAgree").checked = false;
    $("#dPayError").hidden = true;
    paying = false;
    renderDetailOptions();
    updateTotal();
    showView("detail");
    if (opts.fromSearch) {
      setTimeout(function () { scrollElIntoMain($("#availableTitle"), "auto"); }, 80);
    }
  }
  $("#detailBack").addEventListener("click", function () {
    if (detailBackMode === "options" && curOptionsSubtype) {
      showView("options");
      var mainEl = $(".app-main");
      if (mainEl) mainEl.scrollTop = optionsScrollTop;
      return;
    }
    showView("home");
  });
  $("#dChangeSearch").addEventListener("click", function () {
    showView("home");
    setTimeout(function () { openSearch(curSpace ? curSpace._cat : undefined); }, 80);
  });
  $("#dShare").addEventListener("click", function () {
    var text = (curSpace ? curSpace.name + " — " : "") + location.href.split("#")[0];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("Space link copied."); }).catch(function () { toast("Copy the address bar link to share this space."); });
    } else {
      toast("Copy the address bar link to share this space.");
    }
  });
  ["dDate", "dTime", "dDuration"].forEach(function (id) {
    $("#" + id).addEventListener("change", updateTotal);
  });
  $("#dAgree").addEventListener("change", updateTotal);

  var bookingRef = "";
  $("#dBookBtn").addEventListener("click", function () {
    var btn = $("#dBookBtn");
    var t = totals();
    paying = true;
    btn.disabled = true;
    btn.textContent = "Processing payment";
    setTimeout(function () {
      paying = false;
      btn.textContent = "Review & Pay";
      if (t.total <= 50000) {
        bookingRef = "WN-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
        var chosen = ADDONS.filter(function (a) { return selectedAddons.has(a.id); }).map(function (a) { var v = selectedAddons.get(a.id); return { id: a.id, name: a.name + " — " + v.name, price: v.price }; });
        chosen = chosen.concat(equipChosenList());
        var booking = {
          ref: bookingRef,
          spaceId: curSpace.id,
          category: curSpace._cat,
          spaceName: curSpace.name,
          type: curSubtypeName || CAT_LABELS[curSpace._cat] || "Workspace",
          variant: curSpace._sizes[sizeIdx][0],
          status: "confirmed",
          pass: PASSES[passIdx].name,
          dateISO: $("#dDate").value,
          dateText: $("#dDate").value ? new Date($("#dDate").value + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not selected",
          time: $("#dTime").value,
          duration: $("#dDuration").options[$("#dDuration").selectedIndex].text,
          addons: chosen.map(function (a) { return { name: a.name, price: a.price }; }),
          total: t.total,
          breakdown: { amount: t.amount, addonsAmount: t.addonsAmount, discount: t.discount, fee: t.fee, gst: t.gst, walletDeduct: t.walletDeduct, grossTotal: t.grossTotal },
          lat: curSpace.lat,
          lng: curSpace.lng,
          bookedAt: new Date().toISOString()
        };
        saveBooking(booking);
        if (!getUser()) {
          setUser({ name: "WorkNest Member", email: "", phone: "", since: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) });
        }
        renderAuthBits();
        renderUpNext();
        $("#cRef").textContent = bookingRef;
        $("#cDateText").textContent = booking.dateText;
        $("#cTimeText").textContent = booking.time;
        $("#cSpaceImg").src = img(curSpace.gallery[0], 900);
        $("#cSpaceImg").alt = curSpace.name;
        $("#cCatPill").textContent = curSubtypeName || CAT_LABELS[curSpace._cat] || "Workspace";
        $("#cSpaceName").textContent = booking.spaceName;
        $("#cSpaceRate").innerHTML = '<span class="star">★</span> ' + curSpace.rating.toFixed(1);
        $("#cSpaceArea").textContent = curSpace.area;
        $("#cMetaType").textContent = curSubtypeName || CAT_LABELS[curSpace._cat] || "—";
        $("#cMetaSize").textContent = booking.variant;
        $("#cMetaPass").textContent = booking.pass;
        $("#cMetaDuration").textContent = booking.duration;
        var addonsWrap = $("#cAddonsWrap");
        if (chosen.length) {
          addonsWrap.hidden = false;
          $("#cAddonsList").innerHTML = chosen.map(function (a) {
            return '<span class="cf-chip">' + a.name + "<small>" + fmt(a.price) + "/mo</small></span>";
          }).join("");
        } else {
          addonsWrap.hidden = true;
          $("#cAddonsList").innerHTML = "";
        }
        var confirmRows = [
          ["Workspace", fmt(t.amount)],
          ["Add-ons", fmt(t.addonsAmount)],
          ["Service fee", fmt(t.fee)]
        ];
        if (t.discount) confirmRows.push(["Coupon discount", "−" + fmt(t.discount)]);
        confirmRows.push(["GST (18%)", fmt(t.gst)]);
        if (t.walletDeduct) confirmRows.push(["Wallet deduction", "−" + fmt(t.walletDeduct)]);
        confirmRows.push(["Total paid", fmt(booking.total)]);
        $("#cRows").innerHTML = confirmRows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");
        $("#dPayError").hidden = true;
        showView("confirm");
      } else {
        updateTotal();
        var err = $("#dPayError");
        err.hidden = false;
        err.textContent = "Payment declined for " + fmt(t.total) + ". No charge was made. Try a shorter duration or a smaller plan, then try again.";
        err.scrollIntoView({ block: "center" });
      }
    }, 1100);
  });
  $("#cViewBookings").addEventListener("click", function () { openBookingDetail(bookingRef, "confirm"); });
  $("#cCopyRef").addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(bookingRef).then(function () { toast("Booking reference copied."); }).catch(function () { toast(bookingRef); });
    } else {
      toast(bookingRef);
    }
  });
  $("#cInvoiceBtn").addEventListener("click", function () {
    var b = getBookings().find(function (x) { return x.ref === bookingRef; });
    if (b) openInvoice(b); else toast("Booking not found.");
  });

  /* ---------- booking details (own screen) ---------- */
  var bkDetailCurrent = null;
  var bkDetailBackTarget = "bookings";
  function openBookingDetail(ref, backView) {
    var b = getBookings().find(function (x) { return x.ref === ref; });
    if (!b) return;
    bkDetailCurrent = b;
    bkDetailBackTarget = backView || "bookings";
    var meta = bookingStatusMeta(b);
    var statusEl = $("#bkDStatus");
    statusEl.textContent = meta.label;
    statusEl.className = "app-status-chip " + meta.cls;
    $("#bkDRef").textContent = "Booking ref " + b.ref + (b.bookedAt ? " · Booked " + new Date(b.bookedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
    var addonText = (b.addons && b.addons.length) ? b.addons.map(function (a) { return a.name + " (" + fmt(a.price) + "/mo)"; }).join(", ") : "None";
    var rows = [
      ["Workspace", bookingTypeLabel(b)],
      ["Size", bookingSizeLabel(b)],
      ["Property", b.spaceName],
      ["Category", CAT_LABELS[b.category] || b.category || "Workspace"],
      ["Pass", b.pass],
      ["Start", b.dateText + " at " + b.time],
      ["Duration", b.duration],
      ["Add-ons", addonText],
      ["Workspace amount", fmt(b.breakdown ? b.breakdown.amount : b.total)],
      ["Add-ons amount", fmt(b.breakdown ? b.breakdown.addonsAmount : 0)],
      ["Service fee", fmt(b.breakdown ? b.breakdown.fee : 500)],
      ["GST (18%)", fmt(b.breakdown ? b.breakdown.gst : 0)],
      ["Total paid", fmt(b.total)]
    ];
    if (meta.phase === "cancelled" && b.cancelledAt) {
      rows.push(["Cancelled on", new Date(b.cancelledAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })]);
    }
    $("#bkDRows").innerHTML = rows.map(function (r) { return "<div" + (r[0] === "Total paid" ? ' class="bk-total-row"' : "") + "><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");
    $("#bkDLocation").href = "https://www.google.com/maps/search/?api=1&query=" + b.lat + "," + b.lng;
    $("#bkDCancel").hidden = !(meta.phase === "upcoming" || meta.phase === "active");
    showView("booking-detail");
  }
  $("#bkDetailBack").addEventListener("click", function () {
    if (bkDetailBackTarget === "confirm") showView("confirm");
    else if (bkDetailBackTarget === "home") showView("home");
    else { showView("bookings"); renderBookings(); }
  });
  $("#bkDViewSpace").addEventListener("click", function () {
    if (!bkDetailCurrent) return;
    openDetail(bkDetailCurrent.spaceId, { cat: bkDetailCurrent.category || undefined });
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-bkdetails-upnext]") : null;
    if (b) openBookingDetail(b.dataset.bkdetailsUpnext, "home");
  });

  /* Cancellation */
  var cancelBookingRef = null;
  function openCancelBooking(ref) {
    var b = getBookings().find(function (x) { return x.ref === ref; });
    if (!b) return;
    var meta = bookingStatusMeta(b);
    if (meta.phase === "past" || meta.phase === "cancelled") return;
    cancelBookingRef = ref;
    $("#cancelBkSummary").innerHTML = `<strong>${bookingTypeLabel(b)}</strong><span>${bookingSizeLabel(b)} · ${b.spaceName}</span><span>${b.dateText} at ${b.time} · ${b.duration}</span><span>${b.ref}</span>`;
    openModal($("#cancelBookingModal"));
  }
  $("#bkDCancel").addEventListener("click", function () {
    if (!bkDetailCurrent) return;
    openCancelBooking(bkDetailCurrent.ref);
  });
  $("#cancelKeepBtn").addEventListener("click", function () { closeModal($("#cancelBookingModal")); });
  $("#cancelConfirmBtn").addEventListener("click", function () {
    if (!cancelBookingRef) return;
    var doneRef = cancelBookingRef;
    updateBooking(doneRef, { status: "cancelled", cancelledAt: new Date().toISOString() });
    cancelBookingRef = null;
    closeModal($("#cancelBookingModal"));
    renderBookings();
    renderUpNext();
    if (!document.querySelector('[data-view="booking-detail"]').hidden && bkDetailCurrent && bkDetailCurrent.ref === doneRef) {
      openBookingDetail(doneRef, bkDetailBackTarget);
    }
    toast("Booking cancelled. Refund initiated to your original payment method.");
  });

  /* ---------- bookings ---------- */
  var bookingsFilter = "all";
  function bookingMatchesFilter(b, filter) {
    var phase = bookingPhase(b);
    if (filter === "upcoming") return phase === "upcoming" || phase === "active";
    if (filter === "past") return phase === "past";
    if (filter === "cancelled") return phase === "cancelled";
    return true;
  }
  function renderBookings() {
    var all = getBookings();
    var upcomingCount = all.filter(function (b) { var p = bookingPhase(b); return p === "upcoming" || p === "active"; }).length;
    var pastCount = all.filter(function (b) { return bookingPhase(b) === "past"; }).length;
    var cancelledCount = all.filter(function (b) { return bookingPhase(b) === "cancelled"; }).length;
    $("#bookingsSub").textContent = all.length
      ? upcomingCount + " upcoming · " + pastCount + " past · " + cancelledCount + " cancelled"
      : "Your confirmed bookings, saved on this device";
    $$("[data-bkfilter]", $("#bookingsFilters")).forEach(function (b) {
      b.classList.toggle("active", b.dataset.bkfilter === bookingsFilter);
    });
    var list = all.filter(function (b) { return bookingMatchesFilter(b, bookingsFilter); });
    list.sort(function (a, b) {
      var aUp = bookingPhase(a) === "upcoming" || bookingPhase(a) === "active";
      var bUp = bookingPhase(b) === "upcoming" || bookingPhase(b) === "active";
      if (aUp !== bUp) return aUp ? -1 : 1;
      if (aUp) return String(a.dateISO || "").localeCompare(String(b.dateISO || ""));
      return String(b.dateISO || "").localeCompare(String(a.dateISO || ""));
    });
    $("#appBookingsEmpty").hidden = list.length > 0;
    var emptyCopy = {
      all: ["No bookings yet", "When you book a workspace, it will appear here with its date, time and location."],
      upcoming: ["Nothing coming up", "Book a workspace and your next visit will appear here."],
      past: ["No past bookings", "Completed and expired bookings will show up here."],
      cancelled: ["No cancelled bookings", "Bookings you cancel will appear here for your records."]
    }[bookingsFilter] || ["No bookings yet", "When you book a workspace, it will appear here."];
    $("#appBookingsEmptyTitle").textContent = emptyCopy[0];
    $("#appBookingsEmptyText").textContent = emptyCopy[1];
    $("#appBookingsList").innerHTML = list.map(function (b) {
      var meta = bookingStatusMeta(b);
      var addonNames = (b.addons && b.addons.length) ? b.addons.map(function (a) { return a.name; }).join(", ") : "None";
      var canCancel = meta.phase === "upcoming" || meta.phase === "active";
      return `<article class="app-booking is-${meta.cls}">
        <div class="app-booking-head">
          <div>
            <span class="app-booking-cat">${CAT_LABELS[b.category] || "Workspace"}</span>
            <h3>${bookingTypeLabel(b)}</h3>
            <p>${b.spaceName} · ${b.ref}</p>
          </div>
          <span class="app-status-chip ${meta.cls}">${meta.label}</span>
        </div>
        <span class="app-booking-size">${bookingSizeLabel(b)}</span>
        <dl>
          <div><dt>Start</dt><dd>${b.dateText} at ${b.time}</dd></div>
          <div><dt>Duration</dt><dd>${b.duration}</dd></div>
          <div><dt>Pass</dt><dd>${b.pass}</dd></div>
          <div><dt>Addons</dt><dd>${addonNames}</dd></div>
          <div><dt>Total paid</dt><dd>${fmt(b.total)}</dd></div>
        </dl>
        <div class="app-booking-actions">
          <button type="button" class="btn btn-teal btn-sm" data-bkdetails="${b.ref}">Details</button>
          <button type="button" class="btn btn-ghost btn-sm" data-bkview="${b.spaceId}" data-bkcat="${b.category}">View space</button>
          <a class="btn btn-amber btn-sm" href="https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}" target="_blank" rel="noopener">View location</a>
          ${canCancel ? `<button type="button" class="btn btn-ghost btn-sm bk-cancel-link" data-bkcancel="${b.ref}">Cancel</button>` : ""}
        </div>
      </article>`;
    }).join("");
    $$("[data-bkdetails]", $("#appBookingsList")).forEach(function (btn) {
      btn.addEventListener("click", function () { openBookingDetail(btn.dataset.bkdetails); });
    });
    $$("[data-bkview]", $("#appBookingsList")).forEach(function (btn) {
      btn.addEventListener("click", function () { openDetail(btn.dataset.bkview, { cat: btn.dataset.bkcat || undefined }); });
    });
    $$("[data-bkcancel]", $("#appBookingsList")).forEach(function (btn) {
      btn.addEventListener("click", function () { openCancelBooking(btn.dataset.bkcancel); });
    });
    renderUpNext();
  }
  $("#bookingsFilters").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-bkfilter]") : null;
    if (!b) return;
    bookingsFilter = b.dataset.bkfilter;
    renderBookings();
  });

  /* ---------- profile ---------- */
  function renderAuthBits() {
    var btn = $("#appAvatarBtn");
    if (!btn) return;
    var user = getUser();
    if (user && user.name) {
      btn.innerHTML = '<span class="app-avatar-initial">' + user.name.trim().charAt(0).toUpperCase() + "</span>";
    } else {
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    }
  }
  function renderProfile() {
    var user = getUser();
    $("#appGuest").hidden = !!user;
    $("#appProfileMain").hidden = !user;
    if (!user) return;
    $("#appUserAvatar").textContent = user.name.trim().charAt(0).toUpperCase();
    $("#appUserName").textContent = user.name;
    $("#appUserEmail").textContent = user.email || "No email added yet";
    $("#appUserPhone").textContent = user.phone || "No phone added yet";
    $("#appUserSince").textContent = user.since ? "Member since " + user.since : "";
    var bookings = getBookings();
    $("#appStatBookings").textContent = bookings.length;
    $("#appStatSpent").textContent = fmt(bookings.reduce(function (s, b) { return s + (b.total || 0); }, 0));
  }
  $("#appLoginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#appLoginName").value.trim();
    var email = $("#appLoginEmail").value.trim();
    var phone = $("#appLoginPhone").value.replace(/\D/g, "");
    var err = $("#appLoginError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#appLoginName").focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Please enter a valid email address."; $("#appLoginEmail").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#appLoginPhone").focus(); return; }
    err.textContent = "";
    setUser({ name: name, email: email, phone: phone, since: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) });
    renderAuthBits();
    renderProfile();
    toast("Welcome, " + name.split(" ")[0] + ". You are logged in.");
  });
  $("#appLogoutBtn").addEventListener("click", function () {
    try { localStorage.removeItem("worknest_user"); } catch (e) { /* storage unavailable */ }
    renderAuthBits();
    renderProfile();
    toast("Logged out. See you soon.");
  });

  renderHomeSpaces("coworking");
  renderUpNext();
  renderAuthBits();
  renderProfile();
  renderBookings();
  renderFaq("general");
  showView("home");

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline cache is optional */ });
  }
})();
