import { PlaceHolderImages } from "@/lib/placeholder-images";

export type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  link: string;
};

export const getProjectImage = (id: string) => {
    const placeholder = PlaceHolderImages.find(p => p.id === id);
    return placeholder || { imageUrl: 'https://placehold.co/600x400', imageHint: 'placeholder' };
}

export const projectIds = [
  'restaurant',
  'boutique',
  'barber',
  'clinique',
  'ecole',
  'formation',
  'eglise',
  'onglerie',
  'particulier',
];

export const projectLinks: Record<string, string> = {
  restaurant: 'https://ecf-worspace.github.io/vitrines/restaurant/',
  boutique: 'https://ecf-worspace.github.io/vitrines/boutique/',
  barber: 'https://ecf-worspace.github.io/vitrines/barber/',
  clinique: 'https://ecf-worspace.github.io/vitrines/clinique/',
  ecole: 'https://ecf-worspace.github.io/vitrines/ecole/',
  formation: 'https://ecf-worspace.github.io/vitrines/formation/',
  eglise: 'https://ecf-worspace.github.io/vitrines/eglise/',
  onglerie: 'https://ecf-worspace.github.io/vitrines/onglerie/',
  particulier: 'https://ecf-worspace.github.io/vitrines/particulier/',
};
