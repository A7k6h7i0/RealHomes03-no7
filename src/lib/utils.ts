import { Property, PropertyBadge } from "@/types";

export function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Deterministic en-US formatting to prevent SSR/client hydration mismatches */
export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatPrice(property: Property): string {
  if (property.priceLabel) return property.priceLabel;
  const formatted = formatUsd(property.price);
  if (property.status === "For Rent") {
    return `$${formatted}.00 Monthly`;
  }
  return `$${formatted}.00`;
}

export function badgeColor(badge: PropertyBadge): string {
  switch (badge) {
    case "Hot":
      return "bg-hot text-white";
    case "Trendy":
      return "bg-trendy text-white";
    case "Featured":
    default:
      return "bg-primary text-white";
  }
}
