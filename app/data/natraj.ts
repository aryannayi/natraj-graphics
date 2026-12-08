export const BRAND_INFO = {
  name: "Natraj Graphics",
  shortName: "NATRAJ GRAPHICS",
  subtitle: "Design • Print • Multimedia",
  tagline: "Designing - Printing - Multimedia",
  motto: "You dream it, we design it!",
  founders: ["Jagdish Limbachiya", "Rakesh Limbachiya"],
  address:
    "L-36, Silver Point Complex, Opp. Vidya Bharti School, Bhatar Road, Surat - 395007 (Guj.) India",
  phones: [
    { label: "Jagdish / Rakesh", display: "+91 92778 55592", href: "tel:+919277855592" },
    { label: "WhatsApp / Mobile", display: "+91 99792 13462", href: "tel:+919979213462" },
    { label: "Office", display: "+91 72848 35548", href: "tel:+917284835548" },
  ],
  email: "natrajgraphics2006@gmail.com",
  links: {
    whatsapp:
      "https://api.whatsapp.com/message/R6AL4XXDLFFZA1?autoload=1&app_absent=0",
    behance: "https://www.behance.net/natrajgrapdb45",
    instagram: "https://www.instagram.com/natrajgraphics/",
    pinterest:
      "https://in.pinterest.com/natrajgraphics2006/?invite_code=27e9bbe2a78b42dc9385947cdac70b31&sender=697354460959115012",
    mapsEmbed:
      "https://maps.google.com/maps?q=Silver+Point+Complex,+Bhatar+Road,+Surat,+Gujarat+395007&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsDirect:
      "https://www.google.com/maps/search/?api=1&query=Silver+Point+Complex,+Opp.+Vidya+Bharti+School,+Bhatar+Road,+Surat+395007",
  },
} as const;

export interface HeroShowcaseCard {
  id: string;
  title: string;
  category: string;
  badge: string;
  tagline: string;
  image: string;
}

export const HERO_CARDS: HeroShowcaseCard[] = [
  {
    id: "corporate-hampers",
    title: "Corporate Hampers",
    category: "Corporate & Personalized Gifting",
    badge: "Bespoke Sets",
    tagline: "Diaries, bottles, pens & luxury gift boxes",
    image: "/images/cards/corporate-hampers.jpg",
  },
  {
    id: "textile-sample-folders",
    title: "Textile Sample Folders",
    category: "All Types of Offset Printing",
    badge: "Surat Specialty",
    tagline: "Custom swatch books & shade cards",
    image: "/images/cards/textile-folders.jpg",
  },
  {
    id: "wedding-invitations",
    title: "Wedding Invitations",
    category: "All Types of Offset Printing",
    badge: "Print + Video",
    tagline: "Royal foil cards & animated e-invites",
    image: "/images/cards/wedding-invitations.jpg",
  },
  {
    id: "brand-identity-print",
    title: "Brand Identity & Print",
    category: "All Types of Offset Printing",
    badge: "Flagship",
    tagline: "Brochures, letterheads & corporate stationery",
    image: "/images/cards/brand-identity.jpg",
  },
  {
    id: "trophies-awards",
    title: "Trophies & Awards",
    category: "Corporate & Personalized Gifting",
    badge: "Laser Engraved",
    tagline: "Crystal, acrylic & metal recognition mementos",
    image: "/images/cards/trophies-awards.jpg",
  },
  {
    id: "packaging-boxes",
    title: "Packaging Boxes",
    category: "All Types of Offset Printing",
    badge: "Die-Cut & Foil",
    tagline: "Rigid boxes, mono cartons & jute/paper bags",
    image: "/images/cards/packaging-boxes.jpg",
  },
  {
    id: "business-cards",
    title: "Business Cards",
    category: "All Types of Offset Printing",
    badge: "400+ GSM",
    tagline: "Spot UV, velvet lamination & gold foil",
    image: "/images/cards/business-cards.jpg",
  },
];

export const MARQUEE_ITEMS = [
  "Offset Printing",
  "Corporate Gifting",
  "Textile Sample Folders",
  "Wedding Cards & Videos",
  "Custom Packaging",
  "Trophies & Awards",
  "Multimedia Design",
];

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  tag: string;
  filterGroup: string;
  image: string;
  specs: string[];
}

export const OFFSET_PRINTING_SERVICES: ServiceItem[] = [
  {
    id: "wedding-cards-videos",
    name: "Wedding Cards & Videos",
    description:
      "Bespoke designer wedding invitations with gold foiling, laser cuts, and synchronized animated WhatsApp video invites.",
    tag: "Print & Digital",
    filterGroup: "Events & Display",
    image: "/images/cards/wedding-invitations.jpg",
    specs: ["350+ GSM Velvet", "Gold Foil & Laser Cut", "HD Video Invite"],
  },
  {
    id: "business-cards",
    name: "Business Cards",
    description:
      "Thick 400+ GSM matte, velvet touch, spot UV, metallic foil, and die-cut visiting cards that leave a lasting first impression.",
    tag: "Brand Essential",
    filterGroup: "Business & Stationery",
    image: "/images/cards/business-cards.jpg",
    specs: ["400–800 GSM", "Spot UV & Emboss", "Gold Edge Foil"],
  },
  {
    id: "textile-sample-folders",
    name: "Textile Sample Folders",
    description:
      "Surat's trusted fabric swatch books, saree/garment shade cards, and rigid sample hangers engineered for textile houses.",
    tag: "Surat Specialty",
    filterGroup: "Textile & Packaging",
    image: "/images/cards/textile-folders.jpg",
    specs: ["Kappa Rigid Board", "Precision Swatch Slots", "Custom Foil Cover"],
  },
  {
    id: "all-types-of-boxes",
    name: "All Types of Boxes",
    description:
      "Custom corrugated mailers, mono cartons, sweet boxes, and luxury magnetic rigid packaging tailored to your product.",
    tag: "Packaging",
    filterGroup: "Textile & Packaging",
    image: "/images/cards/packaging-boxes.jpg",
    specs: ["Rigid & Mono Carton", "Magnetic Flap", "Custom Foam Insert"],
  },
  {
    id: "brochures",
    name: "Brochures & Books",
    description:
      "Tri-fold, bi-fold, and multi-page product catalogs, perfect-bound & hardcover books printed in vibrant CMYK.",
    tag: "Marketing",
    filterGroup: "Business & Stationery",
    image: "/images/services/books-brochures-folders.jpg",
    specs: ["170–300 GSM Art", "Tri-Fold & Catalog", "Aqueous Coating"],
  },
  {
    id: "letterheads",
    name: "Letterheads & Envelopes",
    description:
      "Crisp 100–120 GSM bond letterheads and custom-printed window, A4, DL, and shagun envelopes.",
    tag: "Corporate",
    filterGroup: "Business & Stationery",
    image: "/images/cards/brand-identity.jpg",
    specs: ["100–120 GSM Bond", "Textured Cotton", "DL, A4 & Custom"],
  },
  {
    id: "calendars",
    name: "Calendars",
    description:
      "Custom wall calendars, desk tent calendars, and Wiro-bound corporate planners designed for year-round brand visibility.",
    tag: "Seasonal Bulk",
    filterGroup: "Business & Stationery",
    image: "/images/services/calendars-diaries.jpg",
    specs: ["170–300 GSM Art", "Wiro / Tin Mount", "Desk & Wall Sizes"],
  },
  {
    id: "invoice-books",
    name: "Invoice Books",
    description:
      "Multi-copy NCR carbonless bill books, challans, and GST receipt pads with sequential numbering and clean perforation.",
    tag: "Office Print",
    filterGroup: "Business & Stationery",
    image: "/images/cards/brand-identity.jpg",
    specs: ["NCR Carbonless", "Sequential Numbering", "2/3/4 Copy Sets"],
  },
  {
    id: "hospital-files",
    name: "Hospital Files",
    description:
      "Heavy-duty laminated medical report folders, clinic prescription pads, and X-ray envelopes built for daily handling.",
    tag: "Healthcare",
    filterGroup: "Business & Stationery",
    image: "/images/services/books-brochures-folders.jpg",
    specs: ["300+ GSM Board", "Matte / Gloss Lam", "Die-Cut Pockets"],
  },
  {
    id: "tags",
    name: "Tags & Stickers",
    description:
      "Custom apparel hang tags with brass eyelets & twine alongside waterproof die-cut vinyl product stickers and labels.",
    tag: "Apparel & Labels",
    filterGroup: "Textile & Packaging",
    image: "/images/services/tags-stickers.jpg",
    specs: ["350–500 GSM Tags", "Waterproof Vinyl", "Custom Kiss-Cut"],
  },
  {
    id: "id-cards-badges",
    name: "ID Cards & Certificates",
    description:
      "Durable PVC employee/student ID cards with custom lanyards, lapel pins, and foil-stamped appreciation certificates.",
    tag: "Identity",
    filterGroup: "Events & Display",
    image: "/images/services/id-cards-certificates.jpg",
    specs: ["800 Micron PVC", "Gold Foil Seal", "Satin Lanyards"],
  },
  {
    id: "jute-paper-bags",
    name: "Jute & Paper Bags",
    description:
      "Eco-friendly branded kraft paper carry bags and heavy-duty laminated jute tote bags for boutiques and exhibitions.",
    tag: "Eco Carry",
    filterGroup: "Textile & Packaging",
    image: "/images/cards/packaging-boxes.jpg",
    specs: ["250+ GSM Kraft / Jute", "Rope & Ribbon Handle", "Boutique Sizing"],
  },
];

export const GIFTING_SERVICES: ServiceItem[] = [
  {
    id: "corporate-personalized-gifting",
    name: "Corporate & Personalized Gifting",
    description:
      "End-to-end curated festive, onboarding, and client-appreciation gift sets customized with precision logo branding.",
    tag: "Curated Kits",
    filterGroup: "Corporate Sets",
    image: "/images/cards/corporate-hampers.jpg",
    specs: ["3-in-1 / 5-in-1 Kits", "Custom Box Sleeve", "Pan-India Dispatch"],
  },
  {
    id: "trophies-awards",
    name: "Trophies & Awards",
    description:
      "Custom crystal, wooden, acrylic, and metal trophies with crisp UV printing and laser engraving for corporate & sports events.",
    tag: "Recognition",
    filterGroup: "Awards & Events",
    image: "/images/cards/trophies-awards.jpg",
    specs: ["Optical Crystal", "Laser Engraving", "UV Color Print"],
  },
  {
    id: "wedding-gifts",
    name: "Wedding Hampers & Favors",
    description:
      "Elegant return favors, personalized keepsake boxes, and custom-monogrammed hampers for memorable celebrations.",
    tag: "Celebration",
    filterGroup: "Awards & Events",
    image: "/images/cards/wedding-invitations.jpg",
    specs: ["Monogrammed Sets", "Velvet & Foil Box", "Bulk Event Rates"],
  },
  {
    id: "hamper-boxes",
    name: "Luxury Hamper Boxes",
    description:
      "Luxury rigid magnetic and ribbon-tie hamper boxes with custom foam inserts crafted for multi-item corporate kits.",
    tag: "Luxury Box",
    filterGroup: "Corporate Sets",
    image: "/images/cards/packaging-boxes.jpg",
    specs: ["Kappa Rigid Box", "Custom EVA Foam", "Magnetic Closure"],
  },
  {
    id: "leather-bags-accessories",
    name: "Leather Bags & Accessories",
    description:
      "Executive laptop sleeves, travel duffels, cardholders, and organizers embossed with your company emblem.",
    tag: "Executive",
    filterGroup: "Corporate Sets",
    image: "/images/cards/corporate-hampers.jpg",
    specs: ["PU & Genuine Leather", "Blind Debossing", "Metal Logo Plate"],
  },
  {
    id: "diaries-notebooks",
    name: "Diaries & Notebooks",
    description:
      "Soft-touch PU leather and hardbound executive diaries with debossed logos, ribbon markers, and custom inner pages.",
    tag: "Stationery",
    filterGroup: "Desk & Drinkware",
    image: "/images/services/calendars-diaries.jpg",
    specs: ["80 GSM Natural Paper", "PU Leatherette Cover", "Foil / Deboss Logo"],
  },
  {
    id: "pens",
    name: "Executive Pens",
    description:
      "Sleek metal rollerballs, stylus pens, and eco-bamboo writing instruments with precision laser-engraved branding.",
    tag: "Everyday",
    filterGroup: "Desk & Drinkware",
    image: "/images/cards/brand-identity.jpg",
    specs: ["Metal Rollerball", "Laser Engraving", "Velvet Presentation Case"],
  },
  {
    id: "bottles",
    name: "Insulated Bottles",
    description:
      "Double-wall insulated stainless steel flasks and temperature-display bottles with durable UV or laser logo marking.",
    tag: "Drinkware",
    filterGroup: "Desk & Drinkware",
    image: "/images/services/drinkware.jpg",
    specs: ["304 Stainless Steel", "12h Hot / 24h Cold", "360° UV / Laser Print"],
  },
  {
    id: "mugs",
    name: "Custom Mugs",
    description:
      "Vibrant sublimation ceramic mugs, matte travel tumblers, and magic color-changing mugs for teams and events.",
    tag: "Drinkware",
    filterGroup: "Desk & Drinkware",
    image: "/images/services/drinkware.jpg",
    specs: ["330ml Ceramic", "Dishwasher-Safe Print", "Custom Gift Box"],
  },
  {
    id: "key-chains",
    name: "Key Chains",
    description:
      "Laser-engraved metal, leatherette, and acrylic custom keychains designed for high-recall brand giveaways.",
    tag: "Merchandise",
    filterGroup: "Corporate Sets",
    image: "/images/services/id-cards-certificates.jpg",
    specs: ["Stainless & Leather", "Laser Engraving", "Individual Gift Box"],
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Offset Printing" | "Corporate Gifting" | "Wedding & Events";
  clientType: string;
  image: string;
  summary: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    title: "Executive Onboarding & Festive Hamper",
    category: "Corporate Gifting",
    clientType: "Surat Diamond & Corporate",
    image: "/images/cards/corporate-hampers.jpg",
    summary: "Rigid magnetic box with matte diary, metal pen, and insulated flask.",
  },
  {
    id: "p2",
    title: "Silk & Ethnic Textile Swatch Catalog",
    category: "Offset Printing",
    clientType: "Ring Road Textile House",
    image: "/images/cards/textile-folders.jpg",
    summary: "Hardbound shade card folder with precision-cut fabric swatch slots.",
  },
  {
    id: "p3",
    title: "Royal Emerald & Gold Foil Wedding Suite",
    category: "Wedding & Events",
    clientType: "Bespoke Family Celebration",
    image: "/images/cards/wedding-invitations.jpg",
    summary: "Laser-cut velvet cardstock, gold foil mandala, and wax-sealed envelope.",
  },
  {
    id: "p4",
    title: "Corporate Identity & Brochure System",
    category: "Offset Printing",
    clientType: "Healthcare & Manufacturing",
    image: "/images/cards/brand-identity.jpg",
    summary: "Textured letterheads, tri-fold brochures, and embossed presentation folders.",
  },
  {
    id: "p5",
    title: "Optical Crystal & Gold Award Trophies",
    category: "Corporate Gifting",
    clientType: "Annual Excellence Gala",
    image: "/images/cards/trophies-awards.jpg",
    summary: "Faceted crystal mementos with brushed gold bases and laser engraving.",
  },
  {
    id: "p6",
    title: "Rigid Packaging & Boutique Carry Bags",
    category: "Offset Printing",
    clientType: "Retail & Apparel Brands",
    image: "/images/cards/packaging-boxes.jpg",
    summary: "Die-cut rigid boxes paired with laminated kraft & rope-handle bags.",
  },
  {
    id: "p7",
    title: "400+ GSM Spot-UV & Gold-Edged Cards",
    category: "Offset Printing",
    clientType: "Architects & Founders",
    image: "/images/cards/business-cards.jpg",
    summary: "Velvet laminated visiting cards with raised spot-UV and gilded edges.",
  },
  {
    id: "p8",
    title: "Apparel Hang Tags & Die-Cut Labels",
    category: "Offset Printing",
    clientType: "Fashion & Garment Labels",
    image: "/images/services/tags-stickers.jpg",
    summary: "Brass-eyelet hang tags with cotton twine and waterproof vinyl stickers.",
  },
  {
    id: "p9",
    title: "Annual Planners & Desk Tent Calendars",
    category: "Corporate Gifting",
    clientType: "Pan-India Enterprise",
    image: "/images/services/calendars-diaries.jpg",
    summary: "Gold twin-wire desk planners and leatherette diaries with gilt edges.",
  },
];
