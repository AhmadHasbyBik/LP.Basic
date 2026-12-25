import type { site as id } from "./site.id";

/** Bentuk konten: site.en.ts wajib punya semua kunci yang ada di site.id.ts (dicek TypeScript). */
export type Site = typeof id;

export type IconName =
  | "coffee"
  | "cup"
  | "bean"
  | "milk"
  | "croissant"
  | "truck"
  | "sprout"
  | "flame"
  | "award"
  | "armchair"
  | "wifi"
  | "package";

export type SocialLink = {
  label: string;
  handle: string;
  url: string;
  icon: "instagram" | "tiktok" | "maps";
};

export type Stat = { value: number; suffix: string; label: string; decimals?: number };

export type ServiceItem = {
  name: string;
  icon: IconName;
  price: string;
  unit: string;
  description: string;
  points?: string[];
  featured?: boolean;
  badge?: string;
};

export type WhyItem = { icon: IconName; title: string; text: string };
