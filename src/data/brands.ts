interface BrandLogo {
  src: string;
  width: number;
  height: number;
}

interface Brand {
  name: string;
  description?: string;
  logo?: BrandLogo;
  logoOnDark?: boolean;
  website?: string;
}

export const brands: Brand[] = [
  {
    name: 'Secrid',
    description: 'Slim wallets and compact cardholders designed to fit in a pocket.',
    logo: { src: '/assets/brands/secrid.webp', width: 480, height: 78 },
    website: 'https://secrid.com/en-ie/wallets/all/',
  },
  {
    name: 'Remus Uomo',
    description: 'Look here for suits and blazers, or for shirts and knitwear to wear with separates.',
    logo: { src: '/assets/brands/remus-uomo.webp', width: 422, height: 50 },
    website: 'https://www.remusuomo.com/pages/lookbook',
  },
  {
    name: 'Tom Penn',
    description: 'Smart-casual menswear, including shirts, polos, knitwear and chinos.',
    logo: { src: '/assets/brands/tom-penn-wordmark.webp', width: 627, height: 212 },
    website: 'https://www.mcivorshirtmakers.ie/pages/tom-penn',
  },
  {
    name: 'Bleubird',
    description: 'Outdoor clothing for everyday wear, from fleeces and hoodies to jackets.',
    logo: { src: '/assets/brands/bleubird.webp', width: 480, height: 195 },
    website: 'https://bleubird.com/',
  },
  {
    name: 'Douglas',
    description: 'Tailoring for work and special occasions, alongside blazers, trousers and outerwear.',
    logo: { src: '/assets/brands/douglas.webp', width: 480, height: 65 },
    logoOnDark: true,
    website: 'https://douglasandgrahame.com/brand/douglas/',
  },
  {
    name: 'Drifter',
    description: 'Casual shirts, knitwear and jackets to wear with jeans or cotton trousers.',
    logo: { src: '/assets/brands/drifter.webp', width: 369, height: 310 },
    logoOnDark: true,
    website: 'https://douglasandgrahame.com/brand/dgs-drifter/',
  },
  {
    name: 'Swole Panda',
    description: 'Bamboo socks and boxers, along with woven belts.',
    logo: { src: '/assets/brands/swole-panda.webp', width: 352, height: 60 },
    website: 'https://www.swolepanda.com/',
  },
  {
    name: 'Marcozzi',
    description: 'Men’s footwear, including dress shoes for weddings and other occasions.',
    logo: { src: '/assets/brands/marcozzi.webp', width: 328, height: 310 },
    website: 'https://marcozziofvenice.com/pages/about-us',
  },
  {
    name: 'OLYMP',
    description: 'Business and casual shirts, including easy-care and non-iron styles.',
    logo: { src: '/assets/brands/olymp.webp', width: 480, height: 67 },
    website: 'https://www.olymp.com/de_en/',
  },
  {
    name: 'Marvelis',
    description: 'Business and casual shirts, plus polos and knitwear for everyday wear.',
    logo: { src: '/assets/brands/marvelis.webp', width: 480, height: 80 },
    logoOnDark: true,
    website: 'https://www.marvelis.com/',
  },
  {
    name: 'House of United',
    description: 'Tailored suits and separates for weddings and other occasions.',
    logo: { src: '/assets/brands/house-of-united.webp', width: 480, height: 93 },
    logoOnDark: true,
    website: 'https://houseofu.ie/product-category/suits/',
  },
  {
    name: 'McGregor',
    description: 'Casual menswear with a sporting influence, including shirts, polos and knitwear.',
    logo: { src: '/assets/brands/mcgregor.webp', width: 480, height: 95 },
    website: 'https://mcgregornewyork.com/collections',
  },
];
