import { motion } from 'framer-motion';
import { Camera, Palette, Compass } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import serviceContent from '@/assets/Service-content (2).jpg';
import serviceStorytelling from '@/assets/Service-storytelling (2).jpg';
import serviceGuiding from '@/assets/Service-guiding (2).jpg';

const services = [
  {
    icon: Camera,
    titleKey: 'services.content.title',
    descKey: 'services.content.desc',
    image: serviceContent,
  },
  {
    icon: Palette,
    titleKey: 'services.storytelling.title',
    descKey: 'services.storytelling.desc',
    image: serviceStorytelling,
  },
  {
    icon: Compass,
    titleKey: 'services.guiding.title',
    descKey: 'services.guiding.desc',
    image: serviceGuiding,
  },
];

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {t('services.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-border bg-card h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={t(service.titleKey)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center mb-3">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-card-foreground">
                      {t(service.titleKey)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(service.descKey)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
