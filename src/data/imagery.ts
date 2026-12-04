import hero from '../assets/editorial/hero.webp';
import occasionwear from '../assets/editorial/occasionwear.webp';
import everyday from '../assets/editorial/everyday.webp';
import accessories from '../assets/editorial/accessories.webp';
import occasionwearNavySuit from '../assets/editorial/occasionwear-navy-suit.webp';
import accessoriesNavyTie from '../assets/editorial/accessories-navy-tie.webp';
import giftEnvelope from '../assets/editorial/gift-envelope.webp';
import virginiaMainStreet from '../assets/virginia-main-street.webp';

export const imagery = {
  hero: { src: hero, alt: 'Dark brown suit with a cream shirt and woven tie' },
  occasionwear: { src: occasionwear, alt: 'Textured taupe suit with a brown tie and a buttonhole flower' },
  everyday: { src: everyday, alt: 'Olive overshirt layered over a casual knit' },
  accessories: { src: accessories, alt: 'Woven tie, linen pocket square and brown leather belt' },
  occasionwearPage: { src: occasionwearNavySuit, alt: 'Navy three-piece suit with a green tie and cream pocket square' },
  accessoriesPage: { src: accessoriesNavyTie, alt: 'Patterned navy tie and cream pocket square beside a pale blue shirt' },
  giftEnvelope: { src: giftEnvelope, alt: '' },
};

export const mainStreet = {
  src: virginiaMainStreet,
  alt: 'Pedestrian crossing and buildings on Main Street in Virginia, Co. Cavan',
  credit: 'Eirian Evans',
  source: 'https://commons.wikimedia.org/wiki/File:Main_Street,_Virginia_-_geograph.org.uk_-_8418470.jpg',
  license: 'https://creativecommons.org/licenses/by-sa/2.0/',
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
