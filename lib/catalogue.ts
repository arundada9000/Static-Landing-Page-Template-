import "server-only";
import raw from "@/data/catalogue.json";
import type { Item, Product } from "./types";
import { shelfOf } from "./shelves";

export const allProducts = (raw as Product[]).filter((p) => p.active !== false);
export const listed = allProducts.filter((p) => !p.unlisted);
export const getProduct = (id: string) => allProducts.find((p) => p.id === id);

export const toItem = (p: Product): Item => ({
  id: p.id, name: p.name, line: p.shortDescription, price: p.price, was: p.originalPrice,
  img: p.images[0], category: p.category, shelf: shelfOf(p.category).slug, badge: p.badge,
  tags: p.tags ?? [], options: p.options ?? [], unlisted: p.unlisted,
});
export const items: Item[] = allProducts.map(toItem);
export const onShelf = (slug: string) => listed.filter((p) => shelfOf(p.category).slug === slug);
