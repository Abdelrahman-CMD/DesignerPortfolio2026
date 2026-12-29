const portfolioCases: readonly {
  slug: string;
  name: string;
  placement: "featured" | "accordion" | "hidden";
}[] = [
  { slug: "atotz-detachering", name: "AtotZ Detachering", placement: "featured" },
  { slug: "oppas-by-chaima", name: "Oppas by Chaima", placement: "featured" },
  { slug: "hijaman-cups", name: "Hijama ’N Cups", placement: "featured" },
  { slug: "tareeqi", name: "Tareeqi", placement: "accordion" },
  { slug: "mirqa", name: "MIRQA", placement: "accordion" },
  { slug: "bayn-signal", name: "Bayn Signal", placement: "accordion" },
  { slug: "ayn-al-hikmah", name: "Ayn Al-Hikmah", placement: "accordion" },
  { slug: "guidance-travel", name: "Guidance Travel", placement: "accordion" },
];

export const visibleCases = portfolioCases.filter((project) => project.placement !== "hidden");

export function isVisibleCase(slug: string) {
  return visibleCases.some((project) => project.slug === slug);
}

export function casePosition(slug: string) {
  return String(visibleCases.findIndex((project) => project.slug === slug) + 1).padStart(2, "0");
}

export const caseCount = String(visibleCases.length).padStart(2, "0");

export function nextVisibleCase(slug: string) {
  const index = visibleCases.findIndex((project) => project.slug === slug);
  return visibleCases[(index + 1) % visibleCases.length];
}
