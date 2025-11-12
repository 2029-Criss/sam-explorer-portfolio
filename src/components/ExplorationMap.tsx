import { motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Location {
  id: string;
  nameEn: string;
  nameFr: string;
  country: string;
  position: { x: number; y: number };
  storyEn: string;
  storyFr: string;
  image: string;
}

const locations: Location[] = [
  {
    id: 'nairobi',
    nameEn: 'Nairobi',
    nameFr: 'Nairobi',
    country: 'Kenya',
    position: { x: 65, y: 55 },
    storyEn: 'My home base. Where every adventure begins and ends. The vibrant heart of Kenya, where urban life meets wild nature.',
    storyFr: 'Ma base. Où chaque aventure commence et se termine. Le cœur vibrant du Kenya, où la vie urbaine rencontre la nature sauvage.',
    image: '/Nairombi.jpg',
  },
  {
    id: 'masai-mara',
    nameEn: 'Masai Mara',
    nameFr: 'Masai Mara',
    country: 'Kenya',
    position: { x: 60, y: 60 },
    storyEn: 'Witnessing the great migration — thousands of wildebeest crossing the river. A moment that changed my perspective on nature forever.',
    storyFr: 'Témoin de la grande migration — des milliers de gnous traversant la rivière. Un moment qui a changé ma perspective sur la nature pour toujours.',
    image: '/gallery-culture-3 (2).jpg',
  },
  {
    id: 'mount-kenya',
    nameEn: 'Mount Kenya',
    nameFr: 'Mont Kenya',
    country: 'Kenya',
    position: { x: 68, y: 50 },
    storyEn: 'Reaching the peak at dawn. The sunrise over the clouds reminded me why I explore — to feel truly alive.',
    storyFr: 'Atteindre le sommet à l\'aube. Le lever du soleil au-dessus des nuages m\'a rappelé pourquoi j\'explore — pour me sentir vraiment vivant.',
    image: '/Mont kemya.jpg',
  },
  {
    id: 'Bukavu',
    nameEn: 'Bukavu',
    nameFr: 'Bukavu',
    country: 'DRC',
    position: { x: 55, y: 52 },
    storyEn: 'The vibrant heart of Africa. I explored wild landscapes, met generous souls, and tasted flavorful street food. The energy of Congo is simply unforgettable.',
    storyFr: 'Le cœur vibrant de l\'Afrique. J\'ai exploré des paysages sauvages\'rencontré des âmes généreuses et goûté à une street food pleine de saveurs. l\'énergie du Congo est tout simplement inoubliable.',
    image: '/BUKAVU.jpg',
  },
  {
    id: 'zanzibar',
    nameEn: 'Zanzibar',
    nameFr: 'Zanzibar',
    country: 'Tanzania',
    position: { x: 70, y: 68 },
    storyEn: 'Crystal waters, white sand, and Swahili culture. Explored Stone Town and discovered centuries of history in every corner.',
    storyFr: 'Eaux cristallines, sable blanc et culture swahilie. J\'ai exploré Stone Town et découvert des siècles d\'histoire à chaque coin de rue.',
    image: '/Zanz.jpg',
  },
  {
    id: 'Tanzania',
    nameEn: 'Tanzania',
    nameFr: 'Tanzanie',
    country: 'Tanzania',
    position: { x: 62, y: 65 },
    storyEn: 'Endless plains stretching to the horizon. Saw lions hunting at sunset — raw, powerful, and humbling.',
    storyFr: 'Plaines infinies s\'étendant à l\'horizon. J\'ai vu des lions chasser au coucher du soleil — brut, puissant et humiliant.',
    image: '/Tanz.jpg',
  },
  {
    id: 'kigali',
    nameEn: 'Kigali',
    nameFr: 'Kigali',
    country: 'Rwanda',
    position: { x: 52, y: 62 },
    storyEn: 'The cleanest city in Africa. Learned about resilience, hope, and how a nation can rise from the ashes.',
    storyFr: 'La ville la plus propre d\'Afrique. J\'ai appris la résilience, l\'espoir et comment une nation peut renaître de ses cendres.',
    image: '/Kigali.jpg',
  },
  {
    id: 'mombasa',
    nameEn: 'Mombasa',
    nameFr: 'Mombasa',
    country: 'Kenya',
    position: { x: 72, y: 58 },
    storyEn: 'Where the Indian Ocean meets Kenyan shores. Explored Fort Jesus and tasted fresh seafood by the coast.',
    storyFr: 'Où l\'océan Indien rencontre les côtes kényanes. J\'ai exploré Fort Jesus et dégusté des fruits de mer frais sur la côte.',
    image: '/Mombasa.jpg',
  },
];

export function ExplorationMap() {
  const { t, language } = useLanguage();
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {t('map.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('map.subtitle')}
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Map Background - East Africa simplified illustration */}
          <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-secondary/20 via-primary/10 to-accent/20 rounded-3xl border-4 border-border overflow-hidden">
            {/* Decorative elements representing the region */}
            <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
              {/* Simplified East Africa shape */}
              <path
                d="M 350 100 Q 400 150, 450 180 L 500 220 Q 520 280, 500 350 L 480 420 Q 450 480, 400 520 L 350 540 Q 300 520, 280 480 L 250 400 Q 240 320, 260 250 L 300 180 Q 320 140, 350 100 Z"
                fill="hsl(var(--primary))"
                opacity="0.15"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              
              {/* Lake Victoria suggestion */}
              <ellipse
                cx="380"
                cy="300"
                rx="40"
                ry="35"
                fill="hsl(var(--accent))"
                opacity="0.2"
              />
            </svg>

            {/* Location Pins */}
            {locations.map((location, index) => (
              <motion.button
                key={location.id}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setSelectedLocation(location)}
                className="absolute group cursor-pointer"
                style={{
                  left: `${location.position.x}%`,
                  top: `${location.position.y}%`,
                  transform: 'translate(-50%, -100%)',
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                >
                  <MapPin className="w-8 h-8 text-primary drop-shadow-lg" fill="currentColor" />
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-card px-3 py-1 rounded-lg border border-border opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium shadow-lg">
                    {language === 'en' ? location.nameEn : location.nameFr}
                  </div>
                </motion.div>
              </motion.button>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" fill="currentColor" />
              <span>Kenya</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" fill="currentColor" />
              <span>Uganda</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" fill="currentColor" />
              <span>Tanzania</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" fill="currentColor" />
              <span>Rwanda</span>
            </div>
          </div>
        </motion.div>

        {/* Location Story Dialog */}
        <Dialog open={!!selectedLocation} onOpenChange={() => setSelectedLocation(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">
                {selectedLocation && (language === 'en' ? selectedLocation.nameEn : selectedLocation.nameFr)}
                <span className="text-muted-foreground text-lg font-normal ml-2">
                  {selectedLocation?.country}
                </span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <img
                  src={selectedLocation?.image}
                  alt={selectedLocation?.nameEn}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {selectedLocation && (language === 'en' ? selectedLocation.storyEn : selectedLocation.storyFr)}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
