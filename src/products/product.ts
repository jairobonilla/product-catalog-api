export const CATEGORIES = ['DOG', 'CAT', 'FISH', 'BIRD', 'SMALL_PET'] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  /** Price in USD. */
  price: number;
}
