import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Sam The Explorer',
    'hero.subtitle': 'Discover East Africa through my lens and local experiences',
    'hero.location': 'Nairobi, Kenya',
    
    // About
    'about.title': 'About Me',
    'about.text1': "Hi, I'm Sam — a travel & content creator based in East Africa.",
    'about.text2': 'I explore unique, hidden and cultural spots across Kenya, Uganda, and beyond. My mission is to make people feel the soul of a place, not just see it.',
    'about.text3': 'As a local guide, I help travelers discover authentic African beauty, local food, people, and experiences that most tourists never get to see.',
    'about.text4': 'Through my lens, every journey becomes a story.',
    'about.quote': "It's not just a trip — it's an experience with Sam the Explorer.",
    
    // Services
    'services.title': 'What I Do',
    'services.content.title': 'Travel & Exploration Content',
    'services.content.desc': 'Capturing and sharing unique destinations, nature, and local life.',
    'services.storytelling.title': 'Visual Storytelling & Collaborations',
    'services.storytelling.desc': 'Creating photo and video content for hotels, BnBs, restaurants, and local brands.',
    'services.guiding.title': 'Local Guiding & Experiences',
    'services.guiding.desc': 'Organizing guided tours and experiences for travelers who want to explore Kenya beyond the surface.',
    
    // Content
    'content.title': 'My Content in Action',
    'content.subtitle': 'Every photo tells a story — and every story connects people.',
    
    // Gallery
    'gallery.title': 'Exploration Gallery',
    'gallery.subtitle': 'Explore East Africa through my lens — from the hidden villages to the top of the mountains.',
    'gallery.all': 'All',
    'gallery.nature': 'Nature',
    'gallery.culture': 'Culture',
    'gallery.food': 'Food',
    'gallery.urban': 'Urban Life',
    'gallery.adventure': 'Adventure',
    
    // Contact
    'contact.title': 'Let\'s Connect',
    'contact.email': 'Email',
    'contact.whatsapp': 'WhatsApp',
    
    // Letshigo Spirit
    'letshigo.title': 'The Letshigo Spirit',
    'letshigo.text1': '"Letshigo" isn\'t just a word — it\'s a mindset.',
    'letshigo.text2': 'It means adventure, connection, and the fire to explore beyond what\'s known.',
    'letshigo.text3': 'For me, every journey begins with one shout: LET\'SHIGO!',
    
    // Exploration Map
    'map.title': 'Interactive Exploration Map',
    'map.subtitle': 'Click on each location to discover my stories',
    
    // Footer
    'footer.rights': '© 2025 Sam The Explorer. All rights reserved.',
    'footer.tagline': 'Every journey is a story waiting to be told.',
    'footer.signature': 'The world is calling — Letshigo.',
  },
  fr: {
    // Navigation
    'nav.about': 'À Propos',
    'nav.services': 'Services',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Sam The Explorer',
    'hero.subtitle': "Découvrez l'Afrique de l'Est à travers mon objectif et mes expériences locales",
    'hero.location': 'Nairobi, Kenya',
    
    // About
    'about.title': 'À Propos de Moi',
    'about.text1': "Salut, je suis Sam — créateur de contenu de voyage basé en Afrique de l'Est.",
    'about.text2': "J'explore des lieux uniques, cachés et culturels au Kenya, en Ouganda et au-delà. Ma mission est de faire ressentir l'âme d'un lieu, pas seulement le voir.",
    'about.text3': "En tant que guide local, j'aide les voyageurs à découvrir l'authentique beauté africaine, la nourriture locale, les gens et les expériences que la plupart des touristes ne voient jamais.",
    'about.text4': 'À travers mon objectif, chaque voyage devient une histoire.',
    'about.quote': "Ce n'est pas juste un voyage — c'est une expérience avec Sam the Explorer.",
    
    // Services
    'services.title': 'Ce Que Je Fais',
    'services.content.title': 'Contenu de Voyage & Exploration',
    'services.content.desc': 'Capturer et partager des destinations uniques, la nature et la vie locale.',
    'services.storytelling.title': 'Narration Visuelle & Collaborations',
    'services.storytelling.desc': 'Création de contenu photo et vidéo pour hôtels, BnBs, restaurants et marques locales.',
    'services.guiding.title': 'Guidage Local & Expériences',
    'services.guiding.desc': 'Organisation de visites guidées et expériences pour les voyageurs qui veulent explorer le Kenya au-delà de la surface.',
    
    // Content
    'content.title': 'Mon Contenu en Action',
    'content.subtitle': 'Chaque photo raconte une histoire — et chaque histoire connecte les gens.',
    
    // Gallery
    'gallery.title': "Galerie d'Exploration",
    'gallery.subtitle': "Explorez l'Afrique de l'Est à travers mon objectif — des villages cachés aux sommets des montagnes.",
    'gallery.all': 'Tout',
    'gallery.nature': 'Nature',
    'gallery.culture': 'Culture',
    'gallery.food': 'Nourriture',
    'gallery.urban': 'Vie Urbaine',
    'gallery.adventure': 'Aventure',
    
    // Contact
    'contact.title': 'Restons en Contact',
    'contact.email': 'Email',
    'contact.whatsapp': 'WhatsApp',
    
    // Letshigo Spirit
    'letshigo.title': 'L\'Esprit Letshigo',
    'letshigo.text1': '"Letshigo" n\'est pas qu\'un mot — c\'est un état d\'esprit.',
    'letshigo.text2': 'C\'est l\'énergie d\'aller au-delà, de créer des liens et de découvrir l\'inconnu.',
    'letshigo.text3': 'Chaque aventure commence par un cri : LET\'SHIGO !',
    
    // Exploration Map
    'map.title': 'Carte d\'Exploration Interactive',
    'map.subtitle': 'Cliquez sur chaque lieu pour découvrir mes histoires',
    
    // Footer
    'footer.rights': '© 2025 Sam The Explorer. Tous droits réservés.',
    'footer.tagline': "Chaque voyage est une histoire qui attend d'être racontée.",
    'footer.signature': 'Le monde t\'appelle — Letshigo.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
