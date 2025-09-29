import Navbar from '@/components/Navbar';
import WhyChooseSection from '@/components/WhyChooseSection';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradient animation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 gradient-sky animate-float"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85"></div>
      </div>
      
      <Navbar />
      <div className="relative z-10 pt-16 animate-fade-in">
        <WhyChooseSection language={language} />
      </div>
    </div>
  );
};

export default About;