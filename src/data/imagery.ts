import hero from '../assets/editorial/hero.webp';
import occasionwear from '../assets/editorial/occasionwear.webp';
import everyday from '../assets/editorial/everyday.webp';
import accessories from '../assets/editorial/accessories.webp';
import occasionwearNavySuit from '../assets/editorial/occasionwear-navy-suit.webp';
import accessoriesNavyTie from '../assets/editorial/accessories-navy-tie.webp';
import giftEnvelope from '../assets/editorial/gift-envelope.webp';
import brandsMenswear from '../assets/editorial/brands-menswear.webp';

export const imagery = {
  hero: { src: hero, alt: 'Dark brown suit with a cream shirt and woven tie' },
  occasionwear: { src: occasionwear, alt: 'Textured taupe suit with a brown tie and a buttonhole flower' },
  everyday: { src: everyday, alt: 'Olive overshirt layered over a casual knit' },
  accessories: { src: accessories, alt: 'Woven tie, linen pocket square and brown leather belt' },
  occasionwearPage: { src: occasionwearNavySuit, alt: 'Navy three-piece suit with a green tie and cream pocket square' },
  accessoriesPage: { src: accessoriesNavyTie, alt: 'Patterned navy tie and cream pocket square beside a pale blue shirt' },
  brandsPage: { src: brandsMenswear, alt: 'Folded indigo jeans, an oatmeal jumper and a slate-blue overshirt' },
  giftEnvelope: { src: giftEnvelope, alt: '' },
};

const storefrontSources = import.meta.glob<ImageMetadata>('../assets/storefront.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});
const storefrontPhoto = Object.values(storefrontSources).at(0);

export const storefront = storefrontPhoto && {
  src: storefrontPhoto,
  alt: 'Karlos Conlon standing outside his blue-fronted menswear shop on Main Street in Virginia',
  credit: 'The Anglo-Celt',
  source: 'https://www.anglocelt.ie/2022/06/18/dressed-to-impress/',
};
