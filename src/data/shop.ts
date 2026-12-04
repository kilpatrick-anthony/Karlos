export const shop = {
  name: 'Karlos Conlon Menswear',
  street: 'Main Street',
  town: 'Virginia',
  county: 'Co. Cavan',
  country: 'IE',
  phoneLabel: '086 386 1740',
  phoneLink: 'tel:+353863861740',
  email: 'karlosconlonmenswear@gmail.com',
  wordmark: '/assets/brand/karlos-conlon-wordmark.png',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100076216964827',
    instagram: 'https://www.instagram.com/karlosconlonmenswear/',
  },
  giftUp: {
    siteId: 'cfc8a4f4-eca7-43f2-bdc2-cb877ff0bce2',
    hostedCheckout: '',
  },
};

const mapQuery = encodeURIComponent([shop.name, shop.street, shop.town, shop.county, 'Ireland'].join(', '));

export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapEmbedLink = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;

export const whatsAppLink = 'https://wa.me/' + shop.phoneLink.replace(/^tel:\+/, '');

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/brands/', label: 'Brands' },
  { href: '/special-occasions/', label: 'Occasionwear' },
  { href: '/accessories/', label: 'Accessories' },
  { href: '/gift-vouchers/', label: 'Gift Vouchers' },
  { href: '/contact/', label: 'Visit Us' },
];
