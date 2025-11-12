import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import aboutImage from '@/assets/About-sam (2).jpg';

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={aboutImage}
                alt="Sam The Explorer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              {t('about.title')}
            </h2>
            
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>{t('about.text1')}</p>
              <p>{t('about.text2')}</p>
              <p>{t('about.text3')}</p>
              <p>{t('about.text4')}</p>
            </div>

            <div className="mt-8 p-6 bg-primary/10 rounded-xl border-l-4 border-primary">
              <p className="text-lg italic text-foreground">
                ✨ "{t('about.quote')}"
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
