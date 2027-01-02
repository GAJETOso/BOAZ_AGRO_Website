export type ProduceGroup = { icon: string; name: string; items: string[] };

/** What BOAZ AGRO farms or sources itself. */
export const ourProduce: ProduceGroup[] = [
  { icon: "🌾", name: "Grains", items: ["Rice", "Maize", "Sorghum"] },
  { icon: "🫘", name: "Roots & Legumes", items: ["Cassava", "Soybeans"] },
  { icon: "🌴", name: "Cash Crops", items: ["Oil palm", "Cocoa", "Cashew", "Sesame"] },
  { icon: "🍅", name: "Greenhouse Vegetables", items: ["Tomatoes", "Peppers", "Exotic vegetables"] },
  { icon: "🐄", name: "Livestock", items: ["Cattle", "Goats", "Sheep", "Pigs", "Scorpions"] },
  { icon: "🐔", name: "Poultry", items: ["Chickens", "Turkeys"] },
  { icon: "🐟", name: "Fish & Seafood", items: ["Catfish", "Tilapia", "Prawns"] },
];

/** Further crops members can trade for export on BoazConnect. */
export const platformProduce = ["Pineapple", "Moringa", "Ginger", "Shea", "Hibiscus (zobo)", "Groundnuts"];
