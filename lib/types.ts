export interface ProductOption { id: string; name: string; choices: string[] }
export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  /** In rupees */
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  tags?: string[];
  badge?: string;
  features?: string[];
  options?: ProductOption[];
  /** false hides it completely */
  active?: boolean;
  /** true keeps the page working for people with the link, but leaves it off the shelves */
  unlisted?: boolean;
}
/** The small version of a product that travels to the browser */
export interface Item {
  id: string; name: string; line: string; price: number; was?: number;
  img: string; category: string; shelf: string; badge?: string; tags: string[];
  options: ProductOption[]; unlisted?: boolean;
}
