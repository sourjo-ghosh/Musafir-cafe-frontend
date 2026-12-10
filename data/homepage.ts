/**
 * Strongly typed static editorial & catalog data for the Musafir Cafe homepage.
 * Keeping data isolated allows the homepage Server Components to stay declarative
 * and easily swap in database/CMS fetches later without rewriting UI markup.
 */

export interface ProductItem {
  id: string;
  name: string;
  cartLabel?: string;
  price: number;
  description: string;
  imageUrl: string;
  imageAlt: string;
  isTravelersPick?: boolean;
}

export interface GuestStory {
  id: string;
  tableLabel: string;
  quote: string;
  author: string;
  city: string;
  accentColorClass: string;
}

export const HERO_CONTENT = {
  headline: "Every traveler needs a good stop.",
  subtitle: "Slow coffee, warm corners, and stories from people passing through.",
  imageUrl: "/images/hero-musafir-cafe.jpg",
  imageAlt:
    "Sunlit corner of Musafir Cafe with a steaming speckled ceramic mug, leather travel journal, postcards, and brass compass on an oak table beside a traveler reading by the window",
} as const;

export const SIGNATURE_BREWS: ProductItem[] = [
  {
    id: "ethiopian-sunrise",
    name: "Ethiopian Sunrise",
    price: 6.5,
    description: "Bright and floral, like the first morning in a new city.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCc4DsO2jhXEN1cstYvf95gHgvWehyGYXxpeuXalVAUtlbIkBRhhCapW-dXmc6BdqcVEHel_uu45NjEutUODbrjla5tMuHA5zwFNbHHk_AdF6cOwXehlRTBxRz7m3GcOwG9VV6P_rYn0ZH6XWKCPUowDraXD3Sy5y1YCFILenT9ukh-rNzq5DPn8tv_6WzoF2I7VE6Kpdf3gpwX0dkwnZWZRIe8DsySPqtVy2XQJWIBCae0ekpdtD1y4rU",
    imageAlt: "Ethiopian Sunrise pour-over coffee steaming in morning light",
    isTravelersPick: true,
  },
  {
    id: "colombian-midnight",
    name: "Colombian Midnight",
    price: 6.0,
    description: "Deep cocoa and toasted walnut, steady as a late-night train.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrA2K9NY5XvtqRvRaofhu9nzSM9ltr9ydUwlPR5Ku5DEyTkwpWCR0WvBMbbuehzUjZ_PVhu4Xx7X3CSWWT2AQ8HiBm-Ter7m0FpfqZXhEiWPJnilNOvg1hozXq6OWu5YU2aptBh1hawVNf2VRtPgp9GdXfxrm6fQX70SWokGiw3pno8-dHPAZgssvN-dHZCSOuZktKXXX9dJD_96x56E2fRlLvXJBqWO91wUYXH2s6tKPwIVKHgTAEe-CiTk",
    imageAlt: "Colombian Midnight dark roast in a ceramic mug",
  },
  {
    id: "kyoto-slow-pour",
    name: "Kyoto Slow Pour",
    price: 7.0,
    description: "Clean, silken, and unhurried, like rain on quiet cedar.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrBTSD4zJjQKr5MNDHeeGmqKpWZK0bctqIV8JK-oVThdsMWPKUaSDY-8xVK02PwpPmLIQheLbV25LHKDiK9ARKr1thkaHciSCMtm3nSO4HOGHm4l3WjhUt3fRTGWKFu3VYQv5UON7dFJXBG-pwvJ1mOTGGtLhuCEcUKY7JQ2XD-ye38aqsPVANx4rspAKI-916YJ_NVWDUMasLF10U44spWynCZbVAIhKcTgbv2dw_2oCUBerqzp",
    imageAlt: "Kyoto Slow Pour coffee in a ribbed glass carafe",
  },
  {
    id: "istanbul-cardamom",
    name: "Istanbul Cardamom",
    price: 6.5,
    description:
      "Warm spice and velvety espresso, made for lingering by the window.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCPugRhTswShipSVkwsilv9L35N-s8mqaGxIhrTsdDV90F2OqRN9TY7ePJ2ekKM2zb5YrRIx3kcARykLN5PVmlQZJVQpm6Ov0n8_7eSjaNeiQspWlV1pHnrJ_cyK3-Viog04G_AwUeeFzUMFvg4g-nlM7XWEjKqCf65WfZ45Lj5egaFF5keJH8wALeliETjZJtUndIkGDSUndpMXhbscZpHyZKJDKPDPVmDwn29vvsHNkfSNHpSU_nPbW4",
    imageAlt: "Istanbul Cardamom coffee resting on a soft sand linen napkin",
  },
];

export const HANDCRAFTED_ITEMS: ProductItem[] = [
  {
    id: "stoneware-mug",
    name: "Stoneware Mug",
    cartLabel: "Speckled Stoneware Mug",
    price: 28.0,
    description: "Made by hand, meant to travel.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrDYOw981sGmTX7bnjGCOqV2NnSk1VidSKlcjyQrlCgNDr29PxgLaq33NsPFotF1SBL7FIIeExlEaf0a8CaOC7jjF8AkFFsN7Nhi4wqLPg2gKcP0PYppva8YdvaZlbmHdCDeKV2uy6xCxtwztIBDvintlBwhmnkhGGn4qj-zPz_d02gPW1pVM2g77H4EwXlDZwP-YKxQlOnNpE4ZpyDF3WJxxB691aR0M2rKvAcAuPciNoFPgKOUt8nHiuB9",
    imageAlt: "Handmade speckled ceramic mugs on a warm wooden shelf",
  },
  {
    id: "pocket-leather-journal",
    name: "Pocket Leather Journal",
    price: 34.0,
    description: "Stitched for train notes and quiet mornings.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrDg_aNHWEjEw4QixxSizGLz7oA8y7O97GgQ0EQWNG3scHxbL2MbDpyyupaUwpeU8mhOySU3u5v7OMNwOq7pdUn9KaAu54iQxYzHY_FCxWA2Cj1GjkuwDYF9xbeCOmndoT_r-nsSGbzzDGDh8ijdzoWn2Ln53z4sVyIolnxQdKExfWcJcK-2_beMlUtGluk40tIPAefJqbkeRBO8NveLpPX8D_05C6Th6xJStxXIi9AaQFpBU_OiND87Udok09JA7g",
    imageAlt: "Small leather travel journals on a wooden shelf",
  },
  {
    id: "oatmeal-linen-pouch",
    name: "Oatmeal Linen Pouch",
    price: 24.0,
    description: "Soft-washed linen for tickets and keepsakes.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrDcZFk7yzv_YIvBgxlU9Tw-1MCLI1Itcu-xEvbuRJBieO5poJYwbYnAm-4S39RApwsHLzDtgHl3ytxuoowHqXhHH4yn5mMabWw5xnbrceUbthJuTMiSx2T7b9CcYpeMZ2u3ikyD6KXZ0lYzW_w6sDLXNzxGxffhYecqb8iZlA4YUOtbi0E1sJXZMJgNWdUwvwgD3_dsRsscOLTuFynMpr4iJR8a43lgxlS0WD0NU1ArGaW-OJzgKJNuKYEqRalU",
    imageAlt: "Oatmeal linen travel pouches with brass zippers",
  },
  {
    id: "cedar-fig-candle",
    name: "Cedar & Fig Candle",
    price: 22.0,
    description: "Hand-poured in small batches to bring warmth home.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrDK9PbLFQOX1X-k7lur4wPgH2NiEcCqY_TUE3PJFiRuyAG83GzxSA7TmLp6mp7dY0o4FeCkPp04-aS1TEP5pD9hkjT8h3nmauYKucaSXKOGM9EHj8rMBWEzHro3ImuU7CrWhoHe8E5dZZa4kwItxDhR2jyI8A97xf0ytwe_yVv7sN9mJPCRdBDrCo3YRXV5GAmlSb7kEg3jO1IrrrDznziN4Vi1FggUypLPoP0UEbL61PVoVEx4q-U8IuBBr3fu",
    imageAlt: "Hand-poured amber glass candles on a warm wooden shelf",
  },
];

export const INITIAL_STORIES: GuestStory[] = [
  {
    id: "story-elena",
    tableLabel: "Table: Lisbon",
    quote: "Missed my train, found my favorite cafe.",
    author: "Elena",
    city: "Lisbon",
    accentColorClass: "bg-light-primary",
  },
  {
    id: "story-rohan",
    tableLabel: "Table: Kyoto",
    quote: "Wrote three postcards here while the afternoon rain cleared.",
    author: "Rohan",
    city: "Mumbai",
    accentColorClass: "bg-light-tertiary",
  },
  {
    id: "story-claire",
    tableLabel: "Table: Tangier",
    quote: "The window seat feels like an old friend’s kitchen.",
    author: "Claire",
    city: "Montreal",
    accentColorClass: "bg-light-secondary",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "Our Philosophy",
  heading: "A quiet pause between places",
  body: "“Musafir” means traveler. We opened this corner cafe for people who are always on the move—whether you just stepped off a morning train or are simply wandering a few blocks from home. Here, there is no rush to clear your cup, and every wooden table is named after a city that taught us how to slow down.",
  signOff: "Pick a table. Pick a destination.",
  imageUrl:
    "https://lh3.googleusercontent.com/aida/ALJJyrAAvs1Ng_-jHgK9Hx5Tts7wccl8s3_Vkc3KS4bYFq5Q5X9V3DHLrHwBWEgYpT3YgzDhx5lAjwZOQIdZUPEMqpxDUlZNyqStEkZvFZQA96VvwQZyJbsnfAb63J4qgfgqCDCrcyTlRe-FhdFlniVIFQsCTXOsIrhMeMNbRSomBvCsdAMh-33OfvV3du46E0hHZwGAxX0m2rYxEE6D3Jotu1nM5V5iL7DI-wse3ulXxbMO02nioa0Tc3Wk",
  imageAlt:
    "Warm interior of Musafir Cafe with wooden tables, a vintage map on the wall, and golden sunlight",
} as const;

export const CAFE_VISIT_INFO = {
  address: "418 Elmwood Corner, Old Quarter",
  shortAddress: "418 Elmwood Corner",
  landmark: "Two blocks south of Central Station",
  walkTimeBadge: "4 min walk from Central Station",
  hours: [
    "Mon – Fri: 7:00 AM – 7:00 PM",
    "Sat – Sun: 8:00 AM – 8:00 PM",
  ],
} as const;
