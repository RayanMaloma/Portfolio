// Single source of truth for links and the default language.
export const SITE = {
  name: 'Rayan Al-Omaireeni',
  links: {
    linkedin: 'https://www.linkedin.com/in/rayan-omaireeni/',
    whatsapp: 'https://wa.me/966565759145',
  },
  // Arabic first; scripts/site.js switches to a visitor's saved choice.
  lang: 'ar',
  dir: 'rtl',
} as const;
