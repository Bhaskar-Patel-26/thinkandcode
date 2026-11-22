import { ModuleType } from '../types/page';

export interface ModuleDefinition {
  type: ModuleType;
  label: string;
  description: string;
  icon: string;
  defaultTitle: string;
  defaultConfig: Record<string, any>;
}

export const MODULE_DEFINITIONS: Record<ModuleType, ModuleDefinition> = {
  REVIEW: {
    type: 'REVIEW',
    label: 'Google Review',
    description: 'Prompt customers to leave a 5-star Google review instantly',
    icon: 'star',
    defaultTitle: 'Leave Us a Review on Google',
    defaultConfig: {
      url: 'https://g.page/r/.../review',
      buttonText: 'Review on Google ⭐⭐⭐⭐⭐',
      promptText: 'Loved your experience? Please share your feedback!',
    },
  },
  SOCIAL: {
    type: 'SOCIAL',
    label: 'Social Media',
    description: 'Connect all your business social media profiles in one place',
    icon: 'share-2',
    defaultTitle: 'Follow Our Socials',
    defaultConfig: {
      instagram: '',
      facebook: '',
      youtube: '',
      linkedin: '',
      twitter: '',
    },
  },
  WHATSAPP: {
    type: 'WHATSAPP',
    label: 'WhatsApp Chat & Order',
    description: 'Direct 1-tap WhatsApp chat with prefilled message',
    icon: 'message-circle',
    defaultTitle: 'Chat on WhatsApp',
    defaultConfig: {
      phone: '',
      message: 'Hello, I scanned your SmartLink card and would like to know more!',
      buttonText: 'Message Us on WhatsApp',
    },
  },
  MENU: {
    type: 'MENU',
    label: 'Digital Menu',
    description: 'Showcase digital restaurant food and drink menu with categories',
    icon: 'book-open',
    defaultTitle: 'Our Digital Menu',
    defaultConfig: {
      menuPdfUrl: '',
      externalMenuUrl: '',
      items: [
        { name: 'House Special Coffee', price: '$4.50', description: 'Freshly roasted Ethiopian blend' },
        { name: 'Artisan Pastry', price: '$3.75', description: 'Baked daily with French butter' },
      ],
    },
  },
  CONTACT: {
    type: 'CONTACT',
    label: 'Contact Card',
    description: 'Phone call, email, and vCard download',
    icon: 'phone',
    defaultTitle: 'Contact Us',
    defaultConfig: {
      phone: '',
      email: '',
      address: '',
      buttonText: 'Save Contact Card',
    },
  },
  WEBSITE: {
    type: 'WEBSITE',
    label: 'Website Link',
    description: 'Direct link to your official company homepage or shop',
    icon: 'globe',
    defaultTitle: 'Visit Our Official Website',
    defaultConfig: {
      url: 'https://thinkandcode.in',
      buttonText: 'Visit Website',
    },
  },
  MAPS: {
    type: 'MAPS',
    label: 'Google Maps & Location',
    description: 'Provide turn-by-turn directions to your physical store or office',
    icon: 'map-pin',
    defaultTitle: 'Find Us on Maps',
    defaultConfig: {
      mapsUrl: 'https://maps.google.com/?q=',
      address: 'ThinkAndCode Headquarters',
      buttonText: 'Get Directions',
    },
  },
  BOOKING: {
    type: 'BOOKING',
    label: 'Appointment Booking',
    description: 'Calendly, Google Appointments or direct reservation link',
    icon: 'calendar',
    defaultTitle: 'Book an Appointment',
    defaultConfig: {
      bookingUrl: '',
      buttonText: 'Book Now',
    },
  },
  OFFERS: {
    type: 'OFFERS',
    label: 'Offers & Promotions',
    description: 'Promote ongoing discounts, promo codes, and special seasonal deals',
    icon: 'tag',
    defaultTitle: 'Exclusive In-Store Offer',
    defaultConfig: {
      headline: '15% Off Your Next Order',
      promoCode: 'SMART15',
      terms: 'Show this screen at the counter to redeem.',
    },
  },
};
