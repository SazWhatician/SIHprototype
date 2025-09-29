import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import NoticeBoard from '@/components/NoticeBoard';
import WhyChooseSection from '@/components/WhyChooseSection';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative z-10">
        <Hero language={language} />
        <div className="py-16">
          <NoticeBoard language={language} />
        </div>
        <div className="py-16 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
          <WhyChooseSection language={language} />
        </div>
      </div>
    </div>
  );
};

export default Index;
