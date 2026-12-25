import { site } from "@/content/site";

const { currencySymbol, thousands } = site.locale;

/** Harga tanpa simbol mata uang: "Rp9.000" → "9.000", "$2.25" → "2.25". */
export const priceAmount = (price: string) => price.replace(currencySymbol, "").trim();

/** Nilai angka dari teks harga: "Rp9.000" → 9000, "$2.25" → 2.25. */
export const priceValue = (price: string) =>
  Number(
    priceAmount(price)
      .replaceAll(thousands, "")
      .replace(",", ".")
      .replace(/[^\d.]/g, ""),
  );
