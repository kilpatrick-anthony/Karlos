import hero from '../assets/editorial/hero.webp';
import christmasStorefront from '../assets/editorial/christmas-storefront.webp';
import occasionwear from '../assets/editorial/occasionwear.webp';
import everyday from '../assets/editorial/everyday.webp';
import accessories from '../assets/editorial/accessories.webp';
import occasionwearNavySuit from '../assets/editorial/occasionwear-navy-suit.webp';
import accessoriesNavyTie from '../assets/editorial/accessories-navy-tie.webp';
import giftEnvelope from '../assets/editorial/gift-envelope.webp';
import brandsMenswear from '../assets/editorial/brands-menswear.webp';
import weddingInvitation from '../assets/editorial/wedding-invitation.webp';
import familyOccasion from '../assets/editorial/family-occasion.webp';
import weddingTie from '../assets/editorial/wedding-tie.webp';
import weddingLakeside from '../assets/editorial/wedding-lakeside.webp';
import weddingBurgundySuit from '../assets/editorial/wedding-burgundy-suit.webp';
import weddingLightSuits from '../assets/editorial/wedding-light-suits.webp';
import denimBelt from '../assets/editorial/denim-belt.webp';
import voucherRedemption from '../assets/editorial/voucher-redemption.webp';

export const imagery = {
  hero: { src: hero, alt: 'Dark brown suit with a cream shirt and woven tie' },
  christmasStorefront: { src: christmasStorefront, alt: 'Karlos Conlon Menswear storefront in Virginia, Co. Cavan, with a lit Christmas tree in the window.' },
  occasionwear: { src: occasionwear, alt: 'Textured taupe suit with a brown tie and a buttonhole flower' },
  everyday: { src: everyday, alt: 'Two men wearing green and plum collared tops outside Karlos Conlon Menswear.' },
  accessories: { src: accessories, alt: 'Woven tie, linen pocket square and brown leather belt' },
  occasionwearPage: { src: occasionwearNavySuit, alt: 'Navy three-piece suit with a green tie and cream pocket square' },
  accessoriesPage: { src: accessoriesNavyTie, alt: 'Patterned navy tie and cream pocket square beside a pale blue shirt' },
  brandsPage: { src: brandsMenswear, alt: 'Folded indigo jeans, an oatmeal jumper and a slate-blue overshirt' },
  giftEnvelope: { src: giftEnvelope, alt: '' },
  weddingInvitation: { src: weddingInvitation, alt: 'A man in a charcoal suit holding an invitation envelope and a burgundy fabric swatch' },
  familyOccasion: { src: familyOccasion, alt: 'A blue blazer, white shirt and brown lace-up shoes laid out on a bench' },
  weddingTie: { src: weddingTie, alt: 'A patterned plum tie and a plain pale grey pocket square worn with a charcoal suit' },
  weddingLakeside: { src: weddingLakeside, alt: 'Wedding party in dark suits walking along a lakeside path' },
  weddingBurgundySuit: { src: weddingBurgundySuit, alt: 'A man in a burgundy three-piece suit adjusting his bow tie' },
  weddingLightSuits: { src: weddingLightSuits, alt: 'Wedding party in light suits and dark ties walking outdoors' },
  denimBelt: { src: denimBelt, alt: 'A brown leather belt threaded through blue jeans beside brown boots' },
  voucherRedemption: { src: voucherRedemption, alt: 'Someone holding a phone at a counter beside a folded navy jumper' },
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
