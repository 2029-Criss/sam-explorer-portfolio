import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Masonry from 'react-masonry-css';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import nature1 from '@/assets/gallery-nature-1.jpg';
import nature2 from '@/assets/gallery-nature-2 (2).jpg';
import culture1 from '@/assets/gallery-culture-1.jpg';
import culture2 from '@/assets/gallery-culture-2.jpg';
import culture3 from '@/assets/gallery-culture-3 (2).jpg';
import food1 from '@/assets/gallery-food-1.jpg';
import urban1 from '@/assets/gallery-urban-1.jpg';
import adventure1 from '@/assets/gallery-adventure-1.jpg';

type Category = 'all' | 'nature' | 'culture' | 'food' | 'urban' | 'adventure';

interface GalleryImage {
  src: string;
  category: Category;
  alt: string;
}

const galleryImages: GalleryImage[] = [
  { src: nature1, category: 'nature', alt: 'Mountain landscape' },
  { src: culture1, category: 'culture', alt: 'Local market' },
  { src: culture2, category: 'culture', alt: 'Traditional village' },
  { src: food1, category: 'food', alt: 'Traditional cuisine' },
  { src: urban1, category: 'urban', alt: 'City view' },
  { src: adventure1, category: 'adventure', alt: 'Mountain climbing' },
  { src: nature2, category: 'nature', alt: 'Sunset wildlife' },
  { src: culture3, category: 'culture', alt: 'Artisan at work' },
];

export function Gallery() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories: Category[] = ['all', 'nature', 'culture', 'food', 'urban', 'adventure'];

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === selectedCategory);

  const breakpointColumns = {
    default: 3,
    1024: 2,
    640: 1,
  };

  return (
    <section id="gallery" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {t('gallery.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            {t('gallery.subtitle')}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? 'bg-primary text-primary-foreground' : ''}
              >
                {t(`gallery.${category}`)}
              </Button>
            ))}
          </div>
        </motion.div>

        <Masonry
          breakpointCols={breakpointColumns}
          className="flex -ml-4 w-auto"
          columnClassName="pl-4 bg-clip-padding"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={`${image.src}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-4 cursor-pointer group"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </Masonry>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-foreground hover:bg-primary/20"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-6 w-6" />
              </Button>
              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                src={selectedImage}
                alt="Gallery image"
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
