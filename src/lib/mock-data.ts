import type { Offer } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const placeholder = PlaceHolderImages.find(img => img.id === id);
  return {
    url: placeholder?.imageUrl || PlaceHolderImages[0].imageUrl,
    hint: placeholder?.imageHint || PlaceHolderImages[0].imageHint
  };
};

const coffeeImage = getImage('coffee-shop');
const clothingImage = getImage('clothing-store');
const bookImage = getImage('bookstore');
const pizzaImage = getImage('pizza-place');
const electronicsImage = getImage('electronics-store');
const bakeryImage = getImage('bakery');

export const offers: Offer[] = [
  {
    id: '1',
    title: '50% Off All Espresso Drinks',
    description: 'Start your morning right with a delicious espresso drink from The Daily Grind. Valid until 3pm.',
    discount: 50,
    imageUrl: coffeeImage.url,
    imageHint: coffeeImage.hint,
    location: { lat: 34.0522, lng: -118.2437 },
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    boosted: true,
    shopOwnerId: 'shop-owner-1',
  },
  {
    id: '2',
    title: 'Buy One Get One Free on All Jeans',
    description: 'Update your wardrobe with our latest collection of denim. Offer available for a limited time.',
    discount: 50, // Representing BOGO as 50%
    imageUrl: clothingImage.url,
    imageHint: clothingImage.hint,
    location: { lat: 34.055, lng: -118.25 },
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    boosted: false,
    shopOwnerId: 'shop-owner-2',
  },
  {
    id: '3',
    title: '20% Off All Hardcover Books',
    description: 'Get lost in a new story. All hardcover books are now 20% off at Books & Nooks.',
    discount: 20,
    imageUrl: bookImage.url,
    imageHint: bookImage.hint,
    location: { lat: 34.05, lng: -118.24 },
    createdAt: new Date().toISOString(),
    boosted: false,
    shopOwnerId: 'user-12345' // A mock owner
  },
  {
    id: '4',
    title: 'Free Large Pizza with any order over $40',
    description: 'Family night just got better! Get a free large cheese or pepperoni pizza with orders over $40.',
    discount: 25, // Approximate value
    imageUrl: pizzaImage.url,
    imageHint: pizzaImage.hint,
    location: { lat: 34.048, lng: -118.245 },
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    boosted: true,
    shopOwnerId: 'shop-owner-1',
  },
  {
    id: '5',
    title: '15% Off All Headphones and Speakers',
    description: 'Upgrade your audio experience with top brands. Sale ends this Sunday at Tech Universe.',
    discount: 15,
    imageUrl: electronicsImage.url,
    imageHint: electronicsImage.hint,
    location: { lat: 34.058, lng: -118.239 },
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    boosted: false,
    shopOwnerId: 'shop-owner-2',
  },
  {
    id: '6',
    title: 'Morning Pastry & Coffee for $5',
    description: 'Grab a fresh croissant or muffin with a small coffee for just $5. Weekdays 7am-10am.',
    discount: 30, // Approximate value
    imageUrl: bakeryImage.url,
    imageHint: bakeryImage.hint,
    location: { lat: 34.051, lng: -118.248 },
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    boosted: false,
    shopOwnerId: 'shop-owner-1',
  },
];
