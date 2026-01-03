
import { MenuItem, ScrollStep } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { id: '1', name: 'Espresso', price: '$3.50', description: 'Rich, dark, and perfectly pulled.', category: 'Coffee' },
  { id: '2', name: 'Pour Over', price: '$4.50', description: 'Ethiopian Yirgacheffe, floral and bright.', category: 'Coffee' },
  { id: '3', name: 'Cortado', price: '$4.00', description: 'Equal parts espresso and steamed milk.', category: 'Coffee' },
  { id: '4', name: 'Cold Brew', price: '$5.00', description: 'Steeped for 18 hours, smooth finish.', category: 'Coffee' },
  { id: '5', name: 'Matcha Latte', price: '$5.50', description: 'Ceremonial grade Uji matcha with oat milk.', category: 'Tea' },
  { id: '6', name: 'Almond Croissant', price: '$4.75', description: 'Double-baked with house-made frangipane.', category: 'Pastry' },
];

export const SCROLL_STEPS: ScrollStep[] = [
  { title: "The Grind", description: "Precision milled for optimal flavor extraction.", start: 10, end: 30 },
  { title: "The Bloom", description: "Releasing captured aromatics in a gentle rise.", start: 40, end: 60 },
  { title: "The Pour", description: "A steady, circular stream of liquid gold.", start: 70, end: 90 },
];

export const COLORS = {
  dark: '#1a1512',
  bean: '#3c2a20',
  crema: '#d4a574',
  milk: '#f3e9dc',
};
