export const BEER_CATEGORY = 'Cervezas Artesanales';

/** Precio por cerveza según el total de cervezas en el carrito. */
export const beerUnitPrice = (totalBeers: number): number => {
  if (totalBeers >= 12) return 65;
  if (totalBeers >= 6) return 70;
  return 75;
};

export interface CraftBeer {
  id: string;
  name: string;
  style: string;
  abv: string;
  notes: string[];
  accent: string; // hsl color of the label
}

export const craftBeers: CraftBeer[] = [
  { id: 'cerveza-ave-paraiso', name: 'Ave Paraíso', style: 'Pale Ale', abv: '5.5%', accent: '186 70% 48%',
    notes: ['Notas a malta y cereales', 'Refrescante y tropical', 'Ligero toque a cáscara de naranja'] },
  { id: 'cerveza-demvox', name: 'Demvox', style: 'Red Ale', abv: '6.5%', accent: '345 70% 48%',
    notes: ['Ligera y de color rojizo', 'Sabor a malta tipo caramelo', 'Aroma floral'] },
  { id: 'cerveza-88-89', name: '88-89', style: 'Oak Aged Bourbon Stout', abv: '8.5%', accent: '255 70% 55%',
    notes: ['Robusta y de color negro', 'Sabor a malta tipo chocolate', 'Aroma a roble y pino seco'] },
];
