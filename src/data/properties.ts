export interface Property {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceNumeric: number;
  type: "Villa" | "Modern Home" | "Townhouse" | "Penthouse";
  listingMode: "Buy" | "Rent" | "Sell";
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  description: string;
  features: string[];
  agent: {
    name: string;
    role: string;
    phone: string;
  };
}

export interface StatItem {
  value: string;
  label: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: string;
  quote: string;
  image: string;
}

export const PROPERTIES: Property[] = [
  {
    id: "serenity-haven",
    title: "Serenity Haven",
    subtitle: "Luxury Modern Living",
    price: "$340,000",
    priceNumeric: 340000,
    type: "Villa",
    listingMode: "Buy",
    location: "Malibu, CA",
    beds: 4,
    baths: 3,
    sqft: "2,850 sqft",
    image: "/images/prop-1.jpg",
    description:
      "An architectural sanctuary crafted with board-formed concrete, floor-to-ceiling low-iron glass, and seamless indoor-outdoor flow onto a private infinity pool terrace.",
    features: [
      "Infinity-edge saltwater pool",
      "Smart home climate & lighting",
      "Chef's kitchen with Gaggenau appliances",
      "Private landscaped courtyard",
    ],
    agent: {
      name: "Elena Vance",
      role: "Senior Luxury Advisor",
      phone: "+1 (310) 555-0148",
    },
  },
  {
    id: "timber-ridge",
    title: "Timber Ridge",
    subtitle: "Contemporary Glass Estate",
    price: "$485,000",
    priceNumeric: 485000,
    type: "Modern Home",
    listingMode: "Buy",
    location: "Austin, TX",
    beds: 4,
    baths: 4,
    sqft: "3,400 sqft",
    image: "/images/prop-2.jpg",
    description:
      "Warm cedar soffits meet blackened steel framing in this tranquil estate surrounded by mature oaks, featuring double-height living spaces and a sunlit gallery.",
    features: [
      "Cedar & blackened steel facade",
      "Double-height great room",
      "EV-ready 2-car glass garage",
      "Solar roof & battery storage",
    ],
    agent: {
      name: "Marcus Sterling",
      role: "Architectural Specialist",
      phone: "+1 (512) 555-0192",
    },
  },
  {
    id: "obsidian-town",
    title: "Obsidian Town",
    subtitle: "Urban Minimalist Residence",
    price: "$410,000",
    priceNumeric: 410000,
    type: "Townhouse",
    listingMode: "Buy",
    location: "Seattle, WA",
    beds: 3,
    baths: 3,
    sqft: "2,420 sqft",
    image: "/images/prop-3.jpg",
    description:
      "Clean geometric lines and acoustic triple-pane glazing define this urban townhouse, offering serene city living steps from waterfront parks and galleries.",
    features: [
      "Private rooftop lounge deck",
      "Radiant heated limestone floors",
      "Custom walnut millwork",
      "Walkable waterfront access",
    ],
    agent: {
      name: "Claire Lin",
      role: "Urban Portfolio Lead",
      phone: "+1 (206) 555-0174",
    },
  },
  {
    id: "horizon-cantilever",
    title: "Horizon Cantilever",
    subtitle: "Hillside Panoramic Villa",
    price: "$690,000",
    priceNumeric: 690000,
    type: "Villa",
    listingMode: "Buy",
    location: "Aspen, CO",
    beds: 5,
    baths: 4,
    sqft: "4,150 sqft",
    image: "/images/prop-4.jpg",
    description:
      "Dramatically cantilevered over a pine-lined ridge, this residence captures unobstructed sunset vistas through 14-foot motorized glass walls.",
    features: [
      "Cantilevered sunset terrace",
      "Wine cellar & tasting room",
      "Wood-burning architectural hearth",
      "Private guest studio",
    ],
    agent: {
      name: "Julian Brooks",
      role: "Mountain Estates Director",
      phone: "+1 (970) 555-0133",
    },
  },
  {
    id: "courtyard-pavilion",
    title: "Courtyard Pavilion",
    subtitle: "Reflecting Pool Sanctuary",
    price: "$520,000",
    priceNumeric: 520000,
    type: "Modern Home",
    listingMode: "Rent",
    location: "Miami, FL",
    beds: 4,
    baths: 4,
    sqft: "3,180 sqft",
    image: "/images/prop-5.jpg",
    description:
      "Designed around a tranquil central reflecting pool, this pavilion-style home pairs warm teak ceilings with breezy travertine terraces for effortless coastal living.",
    features: [
      "Central reflecting pool & koi garden",
      "Hurricane-impact architectural glass",
      "Outdoor summer kitchen",
      "Direct marina & bay proximity",
    ],
    agent: {
      name: "Sofia Alvarez",
      role: "Coastal Living Advisor",
      phone: "+1 (305) 555-0165",
    },
  },
  {
    id: "skyline-atelier",
    title: "Skyline Atelier",
    subtitle: "Glass & Steel Penthouse",
    price: "$760,000",
    priceNumeric: 760000,
    type: "Penthouse",
    listingMode: "Rent",
    location: "New York, NY",
    beds: 3,
    baths: 3,
    sqft: "2,980 sqft",
    image: "/images/prop-6.jpg",
    description:
      "A light-filled multi-level glass and steel residence crowning a boutique architectural building, complete with wraparound skyline terraces.",
    features: [
      "Private elevator foyer",
      "Wraparound landscaped terrace",
      "Custom Italian marble island",
      "24/7 concierge & wellness studio",
    ],
    agent: {
      name: "Elena Vance",
      role: "Senior Luxury Advisor",
      phone: "+1 (310) 555-0148",
    },
  },
];

export const STATS: StatItem[] = [
  { value: "8k", label: "Architecture Done" },
  { value: "14k", label: "Property Sold" },
  { value: "16k", label: "Customer Happy" },
  { value: "26k", label: "Retain Review" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "david-s",
    name: "David.S",
    role: "Homeowner",
    rating: "9.8/10 rated",
    quote:
      '"I found my dream home in less than two weeks! The search filters made it effortless to narrow down options, and the team was transparent at every step. Truly a stress-free experience."',
    image: "/images/buyer-1.jpg",
  },
  {
    id: "marcus-r",
    name: "Marcus R",
    role: "Homeowner",
    rating: "9.9/10 rated",
    quote:
      '"As a first-time buyer, I felt completely supported. They answered all my questions, arranged private tours promptly, and negotiated a fantastic price. I could not be happier with my new home."',
    image: "/images/buyer-2.jpg",
  },
  {
    id: "jay-sho",
    name: "Jay Sho",
    role: "Homeowner",
    rating: "10/10 rated",
    quote:
      '"Selling my home with Agents was smooth and surprisingly fast. Their architectural photography and pricing strategy brought multiple offers in the first week. Highly recommended!"',
    image: "/images/buyer-3.jpg",
  },
];
