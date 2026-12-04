interface BrandLogo {
  src: string;
  width: number;
  height: number;
}

interface BrandLink {
  href: string;
  label: string;
}

interface Brand {
  name: string;
  description?: string;
  logo?: BrandLogo;
  collection?: BrandLink;
}

export const brands: Brand[] = [
  {
    name: 'Secrid',
    description: 'Slim wallets and compact cardholders designed to fit in a pocket.',
    collection: { href: 'https://secrid.com/en-ie/wallets/all/', label: 'View the wallets' },
  },
  {
    name: 'Remus Uomo',
    description: 'Look here for suits and blazers, or for shirts and knitwear to wear with separates.',
    logo: { src: '/assets/brands/remus-uomo.webp', width: 422, height: 50 },
    collection: { href: 'https://www.remusuomo.com/pages/lookbook', label: 'View the lookbook' },
  },
  {
    name: 'Tom Penn',
    description: 'Smart-casual menswear, including shirts, polos, knitwear and chinos.',
  },
  {
    name: 'Bleubird',
    description: 'Outdoor clothing for everyday wear, from fleeces and hoodies to jackets.',
    collection: { href: 'https://bleubird.com/', label: 'Explore Bleubird' },
  },
  {
    name: 'Douglas',
    description: 'Tailoring for work and special occasions, alongside blazers, trousers and outerwear.',
    collection: { href: 'https://douglasandgrahame.com/brand/douglas/', label: 'View the lookbook' },
  },
  {
    name: 'Drifter',
    description: 'Casual shirts, knitwear and jackets to wear with jeans or cotton trousers.',
    collection: { href: 'https://douglasandgrahame.com/brand/dgs-drifter/', label: 'View the lookbook' },
  },
  {
    name: 'Swole Panda',
    description: 'Bamboo socks and boxers, along with woven belts.',
    collection: { href: 'https://www.swolepanda.com/', label: 'Explore the range' },
  },
  {
    name: 'Marcozzi',
    description: 'Men’s footwear, including dress shoes for weddings and other occasions.',
    collection: { href: 'https://marcozziofvenice.com/pages/about-us', label: 'Explore the brand' },
  },
  {
    name: 'OLYMP',
    description: 'Business and casual shirts, including easy-care and non-iron styles.',
    collection: { href: 'https://www.olymp.com/uk_en/', label: 'Explore OLYMP' },
  },
  {
    name: 'Marvelis',
    description: 'Business and casual shirts, plus polos and knitwear for everyday wear.',
  },
  {
    name: 'HOU',
  },
  {
    name: 'McGregor',
    description: 'Casual menswear with a sporting influence, including shirts, polos and knitwear.',
    collection: { href: 'https://mcgregornewyork.com/collections', label: 'View the collections' },
  },
];
