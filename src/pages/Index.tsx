import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { LetshigoSpirit } from '@/components/LetshigoSpirit';
import { ExplorationMap } from '@/components/ExplorationMap';
import { ContentShowcase } from '@/components/ContentShowcase';
import { Gallery } from '@/components/Gallery';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen">
          <Navbar />
          <Hero />
          <About />
          <Services />
          <LetshigoSpirit />
          <ExplorationMap />
          <ContentShowcase />
          <Gallery />
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default Index;
