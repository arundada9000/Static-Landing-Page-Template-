/**
 * What a product does when it has your attention. Each one behaves like the thing
 * it is, so no two neighbours on a shelf move the same way.
 */
export type Act = "flower" | "sprout" | "sparkle" | "ribbon" | "flash" | "watch" | "hanger" | "steps" | "strap" | "sound" | "strings" | "keys" | "bulb" | "charge" | "screen" | "steam" | "beans" | "pour" | "slice" | "rise" | "hammock" | "unroll" | "spin" | "sit" | "breeze" | "bell" | "belt" | "scribble" | "glare" | "cards";
/** Words in the product's address, most particular first */
const WORDS: [RegExp, Act][] = [
  [/bonsai|succulent|plant-pot|vase/, "sprout"], [/album/, "flash"], [/hamper|proposal/, "ribbon"], [/watch/, "watch"], [/card-holder/, "cards"], [/aviator/, "glare"], [/journal|desk/, "scribble"],
  [/guitar/, "strings"], [/headphone|earbud/, "sound"], [/keyboard|mouse/, "keys"], [/bulb|lamp/, "bulb"], [/power-station|charging/, "charge"], [/monitor/, "screen"], [/doorbell/, "bell"], [/purifier/, "breeze"],
  [/coffee-beans/, "beans"], [/mug|coffee/, "steam"], [/olive|bottle/, "pour"], [/knife|cutting/, "slice"], [/sourdough/, "rise"], [/hammock/, "hammock"], [/mat$|rug/, "unroll"], [/office-chair/, "spin"], [/sofa|recliner|blanket/, "sit"], [/treadmill/, "belt"],
  [/tote|backpack|duffel|bags|belt/, "strap"],
];
const KINDS: Record<string, Act> = { Flowers: "flower", Jewellery: "sparkle", Gifts: "ribbon", Watches: "watch", Apparel: "hanger", Footwear: "steps", Bags: "strap", Electronics: "charge", Furniture: "sit", Groceries: "pour", Outdoor: "hammock", Fitness: "belt" };
export const actOf = (id: string, category: string): Act => WORDS.find(([w]) => w.test(id))?.[1] ?? KINDS[category] ?? "sparkle";
export const ACT_MS = 2600;
