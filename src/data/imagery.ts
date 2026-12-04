import hero from '../assets/editorial/hero.webp';
import occasionwear from '../assets/editorial/occasionwear.webp';
import everyday from '../assets/editorial/everyday.webp';
import accessories from '../assets/editorial/accessories.webp';

export const imagery = {
  hero: { src: hero, alt: 'Dark brown suit with a cream shirt and woven tie' },
  occasionwear: { src: occasionwear, alt: 'Textured taupe suit with a brown tie and a buttonhole flower' },
  everyday: { src: everyday, alt: 'Olive overshirt layered over a casual knit' },
  accessories: { src: accessories, alt: 'Woven tie, linen pocket square and brown leather belt' },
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
