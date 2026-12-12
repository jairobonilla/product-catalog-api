import type { Product } from './product.js';

/** Synthetic seed data. No real product information. */
const SEED_PRODUCTS: readonly Product[] = [
  { id: '1', name: 'Chicken Recipe Dry Dog Food', description: 'Adult dry dog food, 15 lb bag.', category: 'DOG', price: 39.99 },
  { id: '2', name: 'Rope Tug Dog Toy', description: 'Durable cotton rope toy for medium dogs.', category: 'DOG', price: 9.49 },
  { id: '3', name: 'Salmon Pate Wet Cat Food', description: 'Grain-free wet cat food, 12-pack.', category: 'CAT', price: 18.99 },
  { id: '4', name: 'Clumping Cat Litter', description: 'Unscented clumping litter, 20 lb.', category: 'CAT', price: 14.99 },
  { id: '5', name: 'Tropical Fish Flakes', description: 'Daily nutrition flakes for tropical fish.', category: 'FISH', price: 6.29 },
  { id: '6', name: '10 Gallon Aquarium Kit', description: 'Starter aquarium with filter and LED light.', category: 'FISH', price: 59.99 },
  { id: '7', name: 'Parakeet Seed Mix', description: 'Seed blend for parakeets and small birds.', category: 'BIRD', price: 7.99 },
  { id: '8', name: 'Hamster Habitat', description: 'Two-level habitat with wheel and water bottle.', category: 'SMALL_PET', price: 44.99 },
];

export class ProductRepository {
  private readonly products: readonly Product[];

  constructor(products: readonly Product[] = SEED_PRODUCTS) {
    this.products = products;
  }

  findAll(): Product[] {
    return [...this.products];
  }

  findById(id: string): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
