import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, Calendar, MapPin, AlertTriangle, Info, TrendingUp } from 'lucide-react';
import { fetchCurrentWeather, WeatherData } from '@/services/weatherService';

interface NoticeBoardProps {
  language: 'en' | 'od';
}

const NoticeBoard = ({ language }: NoticeBoardProps) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    // Fetch weather for Bhubaneswar as default
    fetchCurrentWeather('Bhubaneswar')
      .then(setWeatherData)
      .catch(console.error);
  }, []);

  const generateWeatherAlert = () => {
    if (!weatherData) return null;
    
    const temp = weatherData.temperature;
    const humidity = weatherData.humidity;
    
    if (temp > 35) {
      return {
        type: language === 'en' ? 'Heat Alert' : 'ଗରମ ସତର୍କତା',
        title: language === 'en' ? 'Extreme Heat Warning' : 'ଅତ୍ୟଧିକ ଗରମ ଚେତାବନୀ',
        description: language === 'en' 
          ? `Temperature is ${temp}°C. Ensure adequate irrigation and protect crops from heat stress.`
          : `ତାପମାତ୍ରା ${temp}°C। ପର୍ଯ୍ୟାପ୍ତ ଜଳସେଚନ ନିଶ୍ଚିତ କରନ୍ତୁ ଏବଂ ଫସଲକୁ ଗରମରୁ ରକ୍ଷା କରନ୍ତୁ।`,
        priority: 'high' as const,
        icon: AlertTriangle
      };
    } else if (humidity > 80) {
      return {
        type: language === 'en' ? 'Humidity Alert' : 'ଆର୍ଦ୍ରତା ସତର୍କତା',
        title: language === 'en' ? 'High Humidity Detected' : 'ଉଚ୍ଚ ଆର୍ଦ୍ରତା ଚିହ୍ନଟ',
        description: language === 'en'
          ? `Humidity is ${humidity}%. Monitor for fungal diseases and ensure proper ventilation.`
          : `ଆର୍ଦ୍ରତା ${humidity}%। ଫଙ୍ଗଲ ରୋଗ ପାଇଁ ନିରୀକ୍ଷଣ କରନ୍ତୁ ଏବଂ ସଠିକ ବାୟୁ ଚଳାଚଳ ନିଶ୍ଚିତ କରନ୍ତୁ।`,
        priority: 'medium' as const,
        icon: Info
      };
    }
    return null;
  };

  const weatherAlert = generateWeatherAlert();

  const content = {
    en: {
      title: "Latest Updates & Alerts",
      notices: [
        {
          id: 1,
          type: "Weather Alert",
          title: "Heavy Rainfall Expected",
          description: "Monsoon season approaching. Prepare drainage systems and cover sensitive crops.",
          date: "2024-09-28",
          location: "Bhubaneswar, Odisha",
          priority: "high"
        },
        {
          id: 2,
          type: "Market Update",
          title: "Rice Prices Surge",
          description: "Rice market showing upward trend. Good time for harvest and selling.",
          date: "2024-09-27",
          location: "Cuttack, Odisha",
          priority: "medium"
        },
        {
          id: 3,
          type: "Government Scheme",
          title: "PM-KISAN Beneficiary List Updated",
          description: "Check eligibility for PM-KISAN scheme benefits. Apply before deadline.",
          date: "2024-09-26",
          location: "All Districts",
          priority: "low"
        }
      ]
    },
    od: {
      title: "ସର୍ବଶେଷ ଅପଡେଟ୍ ଏବଂ ସତର୍କତା",
      notices: [
        {
          id: 1,
          type: "ପାଗ ସତର୍କତା",
          title: "ପ୍ରବଳ ବର୍ଷା ଆଶଙ୍କା",
          description: "ମୌସୁମୀ season ଆସୁଛି। ଜଳ ନିଷ୍କାସନ ବ୍ୟବସ୍ଥା ପ୍ରସ୍ତୁତ କରନ୍ତୁ ଏବଂ ସମ୍ବେଦନଶୀଳ ଫସଲକୁ ଘୋଡାନ୍ତୁ।",
          date: "2024-09-28",
          location: "ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା",
          priority: "high"
        },
        {
          id: 2,
          type: "ବଜାର ଅପଡେଟ୍",
          title: "ଚାଉଳ ଦାମ ବୃଦ୍ଧି",
          description: "ଚାଉଳ ବଜାରରେ ଊର୍ଦ୍ଧ୍ୱ ଗତି। ଅମଳ ଏବଂ ବିକ୍ରୟ ପାଇଁ ଭଲ ସମୟ।",
          date: "2024-09-27",
          location: "କଟକ, ଓଡ଼ିଶା",
          priority: "medium"
        },
        {
          id: 3,
          type: "ସରକାରୀ ଯୋଜନା",
          title: "PM-KISAN ହିତାଧିକାରୀ ତାଲିକା ଅପଡେଟ୍",
          description: "PM-KISAN ଯୋଜନା ସୁବିଧା ପାଇଁ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ। ଶେଷ ତାରିଖ ପୂର୍ବରୁ ଆବେଦନ କରନ୍ତୁ।",
          date: "2024-09-26",
          location: "ସମସ୍ତ ଜିଲ୍ଲା",
          priority: "low"
        }
      ]
    }
  };

  const currentContent = content[language];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive';
      case 'medium': return 'bg-warning-orange';
      case 'low': return 'bg-primary';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Bell className="text-primary" size={24} />
            <h2 className="text-section text-foreground">
              {currentContent.title}
            </h2>
          </div>
        </div>

        <div className="space-y-4">
          {/* Weather Alert (if any) */}
          {weatherAlert && (
            <Card className="shadow-crop border border-warning-orange bg-gradient-to-r from-warning-orange/10 to-destructive/10 backdrop-blur-sm animate-glow">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <weatherAlert.icon size={20} className="text-warning-orange mt-1 animate-float" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${getPriorityColor(weatherAlert.priority)} text-white`}>
                        {weatherAlert.type}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar size={12} className="mr-1" />
                        {new Date().toLocaleDateString()}
                      </div>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{weatherAlert.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{weatherAlert.description}</p>
                    {weatherData && (
                      <div className="flex items-center text-xs text-muted-foreground mt-2">
                        <MapPin size={12} className="mr-1" />
                        {weatherData.location}, {weatherData.country}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Regular Notices in List Format */}
          <div className="space-y-3">
            {currentContent.notices.map((notice, index) => (
              <Card 
                key={notice.id} 
                className="hover:shadow-crop transition-smooth border border-border bg-card/80 backdrop-blur-sm hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {notice.priority === 'high' ? (
                        <AlertTriangle size={18} className="text-destructive" />
                      ) : notice.priority === 'medium' ? (
                        <Info size={18} className="text-warning-orange" />
                      ) : (
                        <TrendingUp size={18} className="text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={`${getPriorityColor(notice.priority)} text-white text-xs`}>
                          {notice.type}
                        </Badge>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar size={12} className="mr-1" />
                          {notice.date}
                        </div>
                      </div>
                      <h3 className="font-semibold text-foreground mb-1 text-sm">{notice.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                        {notice.description}
                      </p>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <MapPin size={12} className="mr-1" />
                        {notice.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;