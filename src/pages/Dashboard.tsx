import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import { fetchCurrentWeather, WeatherData } from '@/services/weatherService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  Droplets, 
  Thermometer, 
  Wind, 
  MessageSquare, 
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import dashboardBg from '@/assets/dashboard-bg.jpg';

const Dashboard = () => {
  const { language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const { toast } = useToast();

  // Load weather data
  useEffect(() => {
    fetchCurrentWeather('Bhubaneswar')
      .then(setWeatherData)
      .catch(console.error);
  }, []);

  // Mock prediction data
  const predictionData = {
    crop: "Rice",
    location: "Bhubaneswar, Odisha",
    predicted_yield: 4.2,
    confidence: 94,
    harvest_date: "2024-11-15",
    weather: weatherData ? {
      temperature: `${weatherData.temperature}°C`,
      humidity: `${weatherData.humidity}%`,
      rainfall: "12mm", // Would come from forecast data
      wind: `${weatherData.windSpeed} km/h`
    } : {
      temperature: "28°C",
      humidity: "75%",
      rainfall: "12mm",
      wind: "8 km/h"
    },
    recommendations: [
      {
        type: "fertilizer",
        title: "Apply Phosphorus Fertilizer",
        description: "Apply 25kg/ha of phosphorus fertilizer in next 7 days",
        priority: "high",
        status: "pending"
      },
      {
        type: "irrigation",
        title: "Increase Irrigation",
        description: "Increase water supply by 20% due to rising temperature",
        priority: "medium",
        status: "completed"
      },
      {
        type: "pest",
        title: "Monitor for Pests",
        description: "Check for brown plant hopper in next 3 days",
        priority: "low",
        status: "pending"
      }
    ]
  };

  const content = {
    en: {
      title: "Crop Prediction Dashboard",
      subtitle: "AI-powered insights for your farm",
      yieldPrediction: "Yield Prediction",
      recommendations: "Recommendations",
      weather: "Weather Conditions",
      sendSMS: "Send SMS Report",
      confidence: "Confidence",
      harvestDate: "Expected Harvest",
      temperature: "Temperature",
      humidity: "Humidity",
      rainfall: "Rainfall",
      windSpeed: "Wind Speed",
      highPriority: "High Priority",
      mediumPriority: "Medium Priority",
      lowPriority: "Low Priority",
      completed: "Completed",
      pending: "Pending"
    },
    od: {
      title: "ଫସଲ ପୂର୍ବାନୁମାନ ଡ୍ୟାସବୋର୍ଡ",
      subtitle: "ଆପଣଙ୍କ ଚାଷ ପାଇଁ AI-ଚାଳିତ ଅନ୍ତର୍ଦୃଷ୍ଟି",
      yieldPrediction: "ଅମଳ ପୂର୍ବାନୁମାନ",
      recommendations: "ସୁପାରିଶ",
      weather: "ପାଣିପାଗ ଅବସ୍ଥା",
      sendSMS: "SMS ରିପୋର୍ଟ ପଠାନ୍ତୁ",
      confidence: "ଆତ୍ମବିଶ୍ୱାସ",
      harvestDate: "ଆଶା କରାଯାଉଥିବା ଅମଳ",
      temperature: "ତାପମାତ୍ରା",
      humidity: "ଆର୍ଦ୍ରତା",
      rainfall: "ବର୍ଷା",
      windSpeed: "ପବନ ବେଗ",
      highPriority: "ଉଚ୍ଚ ପ୍ରାଥମିକତା",
      mediumPriority: "ମଧ୍ୟମ ପ୍ରାଥମିକତା",
      lowPriority: "ନିମ୍ନ ପ୍ରାଥମିକତା",
      completed: "ସମ୍ପୂର୍ଣ୍ଣ",
      pending: "ଅପେକ୍ଷାରତ"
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

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return currentContent.highPriority;
      case 'medium': return currentContent.mediumPriority;
      case 'low': return currentContent.lowPriority;
      default: return priority;
    }
  };

  const handleSendSMS = async () => {
    setIsLoading(true);
    
    // Simulate SMS sending
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "SMS Sent Successfully",
        description: "Prediction report has been sent to your mobile number.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={dashboardBg} 
          alt="High-tech dashboard background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
      </div>
      
      <Navbar />
      
      <div className="relative z-10 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start mb-8 animate-slide-up">
            <div>
              <h1 className="text-section text-foreground mb-2">{currentContent.title}</h1>
              <p className="text-xl text-muted-foreground">{currentContent.subtitle}</p>
            </div>
            <Button 
              onClick={handleSendSMS}
              disabled={isLoading}
              className="bg-primary hover:bg-primary-glow transition-smooth shadow-crop animate-glow hover:scale-105"
            >
              <MessageSquare size={20} className="mr-2" />
              {isLoading ? "Sending..." : currentContent.sendSMS}
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Prediction Card */}
            <div className="lg:col-span-2 animate-scale-in">
              <Card className="shadow-crop border border-border backdrop-blur-lg bg-card/80 hover:shadow-earth transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp size={24} className="text-primary" />
                    <span>{currentContent.yieldPrediction}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center py-6 animate-float">
                      <h3 className="text-3xl font-bold text-primary mb-2 animate-glow">
                        {predictionData.predicted_yield} tons/hectare
                      </h3>
                      <p className="text-muted-foreground">
                        {predictionData.crop} - {predictionData.location}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold">{currentContent.confidence}</span>
                          <span className="text-primary font-bold">{predictionData.confidence}%</span>
                        </div>
                        <Progress value={predictionData.confidence} className="h-2" />
                      </div>

                      <div>
                        <span className="font-semibold block mb-2">{currentContent.harvestDate}</span>
                        <p className="text-harvest-gold font-bold">{predictionData.harvest_date}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card className="mt-6 shadow-crop border border-border backdrop-blur-lg bg-card/80 animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 size={24} className="text-primary" />
                    <span>{currentContent.recommendations}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {predictionData.recommendations.map((rec, index) => (
                      <div 
                        key={index} 
                        className="border border-border rounded-lg p-4 hover:scale-105 transition-smooth animate-scale-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold">{rec.title}</h4>
                          <div className="flex space-x-2">
                            <Badge className={`${getPriorityColor(rec.priority)} text-white text-xs`}>
                              {getPriorityText(rec.priority)}
                            </Badge>
                            <Badge variant={rec.status === 'completed' ? 'default' : 'secondary'}>
                              {rec.status === 'completed' ? (
                                <>
                                  <CheckCircle size={12} className="mr-1" />
                                  {currentContent.completed}
                                </>
                              ) : (
                                <>
                                  <Clock size={12} className="mr-1" />
                                  {currentContent.pending}
                                </>
                              )}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{rec.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Weather Sidebar */}
            <div className="animate-fade-in">
              <Card className="shadow-crop border border-border backdrop-blur-lg bg-card/80 hover:shadow-earth transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Thermometer size={24} className="text-sky-blue" />
                    <span>{currentContent.weather}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between hover:scale-105 transition-smooth">
                      <div className="flex items-center space-x-2">
                        <Thermometer size={16} className="text-sky-blue animate-float" />
                        <span className="font-medium">{currentContent.temperature}</span>
                      </div>
                      <span className="font-bold">{predictionData.weather.temperature}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Droplets size={16} className="text-sky-blue" />
                        <span className="font-medium">{currentContent.humidity}</span>
                      </div>
                      <span className="font-bold">{predictionData.weather.humidity}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Droplets size={16} className="text-primary" />
                        <span className="font-medium">{currentContent.rainfall}</span>
                      </div>
                      <span className="font-bold">{predictionData.weather.rainfall}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Wind size={16} className="text-muted-foreground" />
                        <span className="font-medium">{currentContent.windSpeed}</span>
                      </div>
                      <span className="font-bold">{predictionData.weather.wind}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Weather Alert */}
              <Card className="mt-6 shadow-crop border border-warning-orange animate-glow backdrop-blur-lg bg-card/80">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle size={20} className="text-warning-orange mt-1 animate-float" />
                    <div>
                      <h4 className="font-semibold text-warning-orange mb-1">Weather Alert</h4>
                      <p className="text-sm text-muted-foreground">
                        Heavy rainfall expected in next 48 hours. Consider drainage measures.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;