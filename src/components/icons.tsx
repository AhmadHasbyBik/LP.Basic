import {
  CakeSlice,
  Cookie,
  Croissant,
  Egg,
  Gift,
  HeartHandshake,
  Leaf,
  MessageSquareText,
  ShoppingBag,
  Store,
  Timer,
  Truck,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/content/site";
import { ctaIsWhatsApp } from "@/lib/contact";

type SvgProps = React.SVGProps<SVGSVGElement>;

/** Roti bulat (sourdough) dengan sayatan — lucide tidak punya ikon loaf. */
export function LoafIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 15.5C3.5 10.3 7.3 6.5 12 6.5s8.5 3.8 8.5 9c0 1.4-1.1 2.5-2.5 2.5H6c-1.4 0-2.5-1.1-2.5-2.5Z" />
      <path d="M8 10.5c1.4 1 2.6 1.4 4 1.4s2.6-.4 4-1.4" />
      <path d="M9.5 14.5h5" />
    </svg>
  );
}

export const iconMap: Record<IconName, LucideIcon | React.ComponentType<SvgProps>> = {
  wheat: Wheat,
  croissant: Croissant,
  bread: LoafIcon,
  cake: CakeSlice,
  cookie: Cookie,
  gift: Gift,
  truck: Truck,
  leaf: Leaf,
  timer: Timer,
  heart: HeartHandshake,
  egg: Egg,
  store: Store,
};

/* Ikon merek (lucide tidak menyertakan logo merek) */
export function WhatsAppIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.59 2 2.16 6.43 2.16 11.88c0 1.74.46 3.45 1.32 4.95L2.08 22l5.3-1.39a9.86 9.86 0 0 0 4.66 1.19h.01c5.45 0 9.88-4.43 9.88-9.88 0-2.64-1.03-5.12-2.88-7.01Zm-7.01 15.2h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.14.83.84-3.06-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.53 3.69-8.21 8.23-8.21 2.2 0 4.26.86 5.81 2.41a8.16 8.16 0 0 1 2.41 5.81c0 4.53-3.69 8.22-8.2 8.22Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.06 0 1.21.88 2.38 1 2.55.12.16 1.74 2.65 4.21 3.72.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

/** Ikon tombol ajakan: WhatsApp, atau ikon netral bila tombol mengarah ke formulir. */
export const CtaIcon = ctaIsWhatsApp ? WhatsAppIcon : ShoppingBag;
export const AskIcon = ctaIsWhatsApp ? WhatsAppIcon : MessageSquareText;

export function InstagramIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 3c.32 2.33 1.73 3.9 4.02 4.06v2.86c-1.33.13-2.5-.3-3.86-1.12v5.22c0 6.63-7.23 8.7-10.13 3.95-1.87-3.06-.73-8.42 5.27-8.64v3.02c-.46.07-.95.19-1.4.34-1.34.45-2.1 1.3-1.89 2.79.41 2.86 5.66 3.7 5.22-1.88V3h2.77Z" />
    </svg>
  );
}

export function MapsIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export const socialIcon = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  maps: MapsIcon,
} as const;
