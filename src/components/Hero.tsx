import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-crop-field.jpg';

interface HeroProps {
  language: 'en' | 'od';
}

const Hero = ({ language }: HeroProps) => {
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Smart Farming with AI-Powered Crop Predictions",
      subtitle: "Maximize your harvest with data-driven insights and intelligent optimization",
      description: "AmaChasi uses advanced AI to analyze soil conditions, weather patterns, and crop data to provide accurate yield predictions and optimization recommendations for Indian farmers.",
      getStarted: "Get Started",
      learnMore: "Learn More",
      features: [
        "AI-Powered Yield Prediction",
        "Real-time Weather Alerts",
        "Soil Analysis & Recommendations"
      ]
    },
    od: {
      title: "AI ଚାଳିତ ଫସଲ ପୂର୍ବାନୁମାନ ସହିତ ସ୍ମାର୍ଟ ଚାଷ",
      subtitle: "ତଥ୍ୟ-ଚାଳିତ ଅନ୍ତର୍ଦୃଷ୍ଟି ଏବଂ ବୁଦ୍ଧିମାନ ଅପ୍ଟିମାଇଜେସନ ସହିତ ଆପଣଙ୍କ ଅମଳକୁ ବୃଦ୍ଧି କରନ୍ତୁ",
      description: "ଆମାଚାସି ଉନ୍ନତ AI ବ୍ୟବହାର କରି ମାଟିର ଅବସ୍ଥା, ପାଣିପାଗ ଏବଂ ଫସଲ ତଥ୍ୟ ବିଶ୍ଳେଷଣ କରି ଭାରତୀୟ କୃଷକମାନଙ୍କ ପାଇଁ ସଠିକ ଅମଳ ପୂର୍ବାନୁମାନ ଏବଂ ଅପ୍ଟିମାଇଜେସନ ସୁପାରିଶ ପ୍ରଦାନ କରେ",
      getStarted: "ଆରମ୍ଭ କରନ୍ତୁ",
      learnMore: "ଅଧିକ ଜାଣନ୍ତୁ",
      features: [
        "AI ଚାଳିତ ଅମଳ ପୂର୍ବାନୁମାନ",
        "ରିଅଲ୍-ଟାଇମ୍ ପାଗ ସତର୍କତା",
        "ମାଟି ବିଶ୍ଳେଷଣ ଏବଂ ସୁପାରିଶ"
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Crop field background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            {/* Main Title */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary font-semibold">
                <Sparkles size={20} />
                <span>AI-Powered Agriculture</span>
              </div>
              <h1 className="text-hero text-foreground leading-tight">
                {currentContent.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {currentContent.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {currentContent.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-4">
              {currentContent.features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center space-x-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border animate-scale-in hover:scale-105 transition-smooth"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <TrendingUp size={16} className="text-primary" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button 
                size="lg"
                onClick={() => navigate('/report')}
                className="bg-gradient-orange-green hover:scale-105 transition-smooth shadow-crop group animate-glow text-white border-0 px-8 py-6"
              >
                {currentContent.getStarted}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/about')}
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-white transition-smooth px-8 py-6"
              >
                {currentContent.learnMore}
              </Button>
            </div>
          </div>

          {/* Right side could have additional visual element */}
          <div className="hidden lg:block animate-fade-in">
            <div className="relative">
              {/* Floating stats or visual elements could go here */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border shadow-crop animate-float hover:scale-105 transition-smooth">
                  <div className="text-3xl font-bold text-primary animate-glow">95%</div>
                  <div className="text-sm text-muted-foreground">Prediction Accuracy</div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border shadow-crop animate-float hover:scale-105 transition-smooth" style={{ animationDelay: '1s' }}>
                  <div className="text-3xl font-bold text-secondary">25%</div>
                  <div className="text-sm text-muted-foreground">Yield Increase</div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border shadow-crop animate-float hover:scale-105 transition-smooth" style={{ animationDelay: '2s' }}>
                  <div className="text-3xl font-bold text-sky-blue">24/7</div>
                  <div className="text-sm text-muted-foreground">Weather Monitoring</div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border shadow-crop animate-float hover:scale-105 transition-smooth" style={{ animationDelay: '3s' }}>
                  <div className="text-3xl font-bold text-fresh-orange">50K+</div>
                  <div className="text-sm text-muted-foreground">Farmers Helped</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;