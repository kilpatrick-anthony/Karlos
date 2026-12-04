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
  description: string;
  logo?: BrandLogo;
  collection?: BrandLink;
}

export const brands: Brand[] = [
  {
    name: 'Suits District',
    description: 'Boys’ suits for communions and weddings.',
    logo: { src: '/assets/brands/suits-district.webp', width: 480, height: 232 },
    collection: { href: 'https://www.suitsdistrict.com/shop/category/boys-suits-3', label: 'View boys’ suits' },
  },
  {
    name: 'Remus Uomo',
    description: 'Look here for suits and blazers, or for shirts and knitwear to wear with separates.',
    logo: { src: '/assets/brands/remus-uomo.webp', width: 422, height: 50 },
    collection: { href: 'https://www.remusuomo.com/pages/lookbook', label: 'View the lookbook' },
  },
  {
    name: 'Walker & Hunt',
    description: 'Shirts, knitwear and overshirts for layering on an ordinary day.',
    logo: { src: '/assets/brands/walker-hunt.webp', width: 480, height: 60 },
    collection: { href: 'https://walkerandhunt.com/collections/walker-hunt', label: 'View the collection' },
  },
  {
    name: 'Mish Mash Jeans',
    description: 'A place to compare jeans in different fits and lighter or darker washes.',
    logo: { src: '/assets/brands/mish-mash.webp', width: 410, height: 85 },
    collection: { href: 'https://www.mishmashjeans.com/collections/jeans', label: 'View the denim range' },
  },
  {
    name: 'Ted Baker',
    description: 'British menswear with patterned shirts and detailing on tailored pieces.',
    logo: { src: '/assets/brands/ted-baker.webp', width: 480, height: 114 },
    collection: { href: 'https://www.tedbaker.com/pages/about-ted', label: 'Explore the brand' },
  },
  {
    name: 'Diesel',
    description: 'Denim and everyday casualwear, from jeans and polos to knitwear.',
    collection: { href: 'https://www.diesel.ie/collections/all-mens', label: 'View the men’s collection' },
  },
];
