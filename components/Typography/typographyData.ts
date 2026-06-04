import type { FontWeight, Variant } from "./Typography.types";

// Mapping of font weights to actual font names for Figtree (headings)
const figtreeWeights: Record<FontWeight, string> = {
  regular: "Figtree_400Regular",
  medium: "Figtree_500Medium",
  semibold: "Figtree_600SemiBold",
  bold: "Figtree_700Bold",
  extrabold: "Figtree_700Bold", // Figtree doesn't have extrabold, use bold
};

// Mapping of font weights to actual font names for Manrope (body text)
const manropeWeights: Record<FontWeight, string> = {
  regular: "Manrope_400Regular",
  medium: "Manrope_500Medium",
  semibold: "Manrope_600SemiBold",
  bold: "Manrope_700Bold",
  extrabold: "Manrope_800ExtraBold",
};

export const variantStyles: Record<Variant, string> = {
  h1: "text-6xl leading-[1.2]", // 60px
  h2: "text-[56px] leading-[1.2]", // 56px
  h3: "text-5xl leading-[1.2]", // 48px
  h4: "text-[40px] leading-[1.2]", // 40px
  h5: "text-[32px] leading-[1.22]", // 32px
  h6: "text-2xl leading-[1.21]", // 24px
  body1: "text-lg leading-[1.223]", // 18px
  body2: "text-base leading-sm", // 16px
  body3: "text-sm leading-sm", // 14px
  caption: "text-xs leading-sm", // 12px
  footer: "text-[10px] leading-sm", // 10px
};

const headingTags: Variant[] = ["h1", "h2", "h3", "h4", "h5", "h6"];

// Get the font family name for a given variant and weight
export const getFontFamily = (
  variant: Variant,
  fontWeight?: FontWeight,
): string => {
  const isHeading = headingTags.includes(variant);

  if (isHeading) {
    // For headings, use Figtree
    const finalWeight = fontWeight || "medium"; // Default to medium
    return figtreeWeights[finalWeight];
  }

  // For body text, use Manrope
  const finalWeight = fontWeight || "regular"; // Default to regular
  return manropeWeights[finalWeight];
};
