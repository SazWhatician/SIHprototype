import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Brain, 
  CloudRain, 
  TrendingUp, 
  Smartphone, 
  Shield, 
  Users,
  Zap,
  BarChart3
} from 'lucide-react';

interface WhyChooseSectionProps {
  language: 'en' | 'od';
}

const WhyChooseSection = ({ language }: WhyChooseSectionProps) => {
  const content = {
    en: {
      title: "Why Choose AmaChasi?",
      subtitle: "Empowering farmers with cutting-edge technology and local expertise",
      features: [
        {
          icon: Brain,
          title: "AI-Powered Intelligence",
          description: "Advanced machine learning algorithms analyze your farm data to provide precise crop yield predictions and optimization strategies."
        },
        {
          icon: CloudRain,
          title: "Real-Time Weather Integration",
          description: "Stay ahead of weather changes with accurate forecasts and instant alerts to protect your crops and plan farming activities."
        },
        {
          icon: TrendingUp,
          title: "Yield Optimization",
          description: "Maximize your harvest output with data-driven recommendations on planting, fertilization, and harvesting timing."
        },
        {
          icon: Smartphone,
          title: "Mobile-First Design",
          description: "Access all features seamlessly on your smartphone with our intuitive, farmer-friendly interface designed for Indian users."
        },
        {
          icon: Shield,
          title: "Secure & Private",
          description: "Your farm data is protected with enterprise-grade security. We never share your information with third parties."
        },
        {
          icon: Users,
          title: "Community Support",
          description: "Connect with fellow farmers, share experiences, and get expert advice from agricultural specialists."
        },
        {
          icon: Zap,
          title: "Instant SMS Alerts",
          description: "Receive critical updates and recommendations directly on your phone via SMS, even without internet connectivity."
        },
        {
          icon: BarChart3,
          title: "Comprehensive Analytics",
          description: "Track your farm's performance over time with detailed reports and insights to improve future harvests."
        }
      ]
    },
    od: {
      title: "କାହିଁକି ଆମାଚାସି ବାଛିବେ?",
      subtitle: "ଅତ୍ୟାଧୁନିକ ପ୍ରଯୁକ୍ତିବିଦ୍ୟା ଏବଂ ସ୍ଥାନୀୟ ଜ୍ଞାନ ସହିତ କୃଷକମାନଙ୍କୁ ସଶକ୍ତ କରିବା",
      features: [
        {
          icon: Brain,
          title: "AI ଚାଳିତ ବୁଦ୍ଧିମତା",
          description: "ଉନ୍ନତ ମେସିନ୍ ଲର୍ନିଂ ଆଲଗୋରିଦମ ଆପଣଙ୍କ ଚାଷ ତଥ୍ୟ ବିଶ୍ଳେଷଣ କରି ସଠିକ ଫସଲ ଅମଳ ପୂର୍ବାନୁମାନ ଏବଂ ଅପ୍ଟିମାଇଜେସନ କୌଶଳ ପ୍ରଦାନ କରେ।"
        },
        {
          icon: CloudRain,
          title: "ରିଅଲ୍-ଟାଇମ୍ ପାଗ ଏକୀକରଣ",
          description: "ସଠିକ ପୂର୍ବାନୁମାନ ଏବଂ ତତକ୍ଷଣାତ୍ ସତର୍କତା ସହିତ ପାଗ ପରିବର୍ତ୍ତନଠାରୁ ଆଗରେ ରୁହନ୍ତୁ ଯାହା ଆପଣଙ୍କ ଫସଲକୁ ସୁରକ୍ଷିତ ରଖେ।"
        },
        {
          icon: TrendingUp,
          title: "ଅମଳ ଅପ୍ଟିମାଇଜେସନ",
          description: "ବୁଣିବା, ସାର ପ୍ରୟୋଗ ଏବଂ ଅମଳ ସମୟ ଉପରେ ତଥ୍ୟ-ଚାଳିତ ସୁପାରିଶ ସହିତ ଆପଣଙ୍କ ଅମଳ ଉତ୍ପାଦନକୁ ସର୍ବାଧିକ କରନ୍ତୁ।"
        },
        {
          icon: Smartphone,
          title: "ମୋବାଇଲ୍-ପ୍ରଥମ ଡିଜାଇନ୍",
          description: "ଭାରତୀୟ ଉପଯୋଗକର୍ତ୍ତାଙ୍କ ପାଇଁ ଡିଜାଇନ କରାଯାଇଥିବା ଆମର ସହଜ, କୃଷକ-ବନ୍ଧୁ ଇଣ୍ଟରଫେସ ସହିତ ଆପଣଙ୍କ ସ୍ମାର୍ଟଫୋନରେ ସମସ୍ତ ବୈଶିଷ୍ଟ୍ୟକୁ ନିରବଚ୍ଛିନ୍ନ ଭାବରେ ଆକ୍ସେସ କରନ୍ତୁ।"
        },
        {
          icon: Shield,
          title: "ସୁରକ୍ଷିତ ଏବଂ ବ୍ୟକ୍ତିଗତ",
          description: "ଆପଣଙ୍କ ଚାଷ ତଥ୍ୟ ଏଣ୍ଟରପ୍ରାଇଜ୍-ଗ୍ରେଡ୍ ସୁରକ୍ଷା ସହିତ ସୁରକ୍ଷିତ। ଆମେ କଦାପି ଆପଣଙ୍କ ସୂଚନା ତୃତୀୟ ପକ୍ଷ ସହିତ ସାଝା କରୁନାହୁଁ।"
        },
        {
          icon: Users,
          title: "ସମ୍ପ୍ରଦାୟ ସହାୟତା",
          description: "ସହକର୍ମୀ କୃଷକମାନଙ୍କ ସହିତ ସଂଯୋଗ କରନ୍ତୁ, ଅଭିଜ୍ଞତା ବାଣ୍ଟନ୍ତୁ ଏବଂ କୃଷି ବିଶେଷଜ୍ଞମାନଙ୍କଠାରୁ ବିଶେଷଜ୍ଞ ପରାମର୍ଶ ପାଆନ୍ତୁ।"
        },
        {
          icon: Zap,
          title: "ତତକ୍ଷଣାତ୍ SMS ସତର୍କତା",
          description: "ଇଣ୍ଟରନେଟ ସଂଯୋଗ ବିନା ମଧ୍ୟ SMS ମାଧ୍ୟମରେ ସିଧାସଳଖ ଆପଣଙ୍କ ଫୋନରେ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଅପଡେଟ୍ ଏବଂ ସୁପାରିଶ ଗ୍ରହଣ କରନ୍ତୁ।"
        },
        {
          icon: BarChart3,
          title: "ବ୍ୟାପକ ବିଶ୍ଳେଷଣ",
          description: "ଭବିଷ୍ୟତ ଅମଳର ଉନ୍ନତି ପାଇଁ ବିସ୍ତୃତ ରିପୋର୍ଟ ଏବଂ ଅନ୍ତର୍ଦୃଷ୍ଟି ସହିତ ସମୟ ସହିତ ଆପଣଙ୍କ ଚାଷର କାର୍ଯ୍ୟଦକ୍ଷତା ଟ୍ରାକ୍ କରନ୍ତୁ।"
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-section text-foreground mb-4">
            {currentContent.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {currentContent.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentContent.features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-crop transition-smooth border border-border bg-card group hover:-translate-y-1 animate-scale-in hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-smooth animate-float">
                    <IconComponent size={32} className="text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseSection;