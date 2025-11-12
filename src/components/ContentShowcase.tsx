import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import nature1 from '@/assets/gallery-nature-1 (2).jpg';
import culture1 from '@/assets/gallery-culture-1 (2).jpg';
import culture2 from '@/assets/gallery-culture-2 (2).jpg';
import food1 from '@/assets/gallery-food-1 (2).jpg';
import urban1 from '@/assets/gallery-urban-1 (2).jpg';
import adventure1 from '@/assets/gallery-adventure-1 (2).jpg';

const showcaseImages = [
  { src: nature1, alt: 'East African mountains' },
  { src: culture1, alt: 'Local market' },
  { src: culture2, alt: 'Traditional village' },
  { src: food1, alt: 'Local cuisine' },
  { src: urban1, alt: 'Nairobi cityscape' },
  { src: adventure1, alt: 'Mountain climbing' },
];

export function ContentShowcase() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {t('content.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('content.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {showcaseImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
