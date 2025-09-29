import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Globe, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { language: currentLanguage, setLanguage: onLanguageChange } = useLanguage();

  const navItems = [
    { key: 'home', en: 'Home', od: 'ଘର', path: '/' },
    { key: 'about', en: 'About', od: 'ବିଷୟରେ', path: '/about' },
    { key: 'report', en: 'Report', od: 'ରିପୋର୍ଟ', path: '/report' },
    { key: 'contact', en: 'Contact Us', od: 'ଯୋଗାଯୋଗ', path: '/contact' },
    { key: 'history', en: 'History', od: 'ଇତିହାସ', path: '/history' },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary cursor-pointer" onClick={() => handleNavigation('/')}>
              AmaChasi
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavigation(item.path)}
                className="text-foreground hover:text-primary transition-smooth font-medium"
              >
                {currentLanguage === 'en' ? item.en : item.od}
              </button>
            ))}
          </div>

          {/* Right Side Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onLanguageChange(currentLanguage === 'en' ? 'od' : 'en')}
              className="flex items-center space-x-2"
            >
              <Globe size={16} />
              <span>{currentLanguage === 'en' ? 'ଓଡ଼ିଆ' : 'English'}</span>
            </Button>

            {/* Auth Button */}
            <Button 
              onClick={() => handleNavigation('/auth')}
              className="bg-primary hover:bg-primary-glow transition-smooth"
            >
              {currentLanguage === 'en' ? 'Login / Sign Up' : 'ଲଗଇନ / ସାଇନ ଅପ'}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleNavigation(item.path)}
                  className="text-left text-foreground hover:text-primary transition-smooth font-medium py-2"
                >
                  {currentLanguage === 'en' ? item.en : item.od}
                </button>
              ))}
              
              <div className="flex flex-col space-y-2 pt-3 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onLanguageChange(currentLanguage === 'en' ? 'od' : 'en')}
                  className="flex items-center space-x-2 justify-center"
                >
                  <Globe size={16} />
                  <span>{currentLanguage === 'en' ? 'ଓଡ଼ିଆ' : 'English'}</span>
                </Button>

                <Button 
                  onClick={() => handleNavigation('/auth')}
                  className="bg-primary hover:bg-primary-glow transition-smooth"
                >
                  {currentLanguage === 'en' ? 'Login / Sign Up' : 'ଲଗଇନ / ସାଇନ ଅପ'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;