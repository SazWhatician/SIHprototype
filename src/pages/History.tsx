import Navbar from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import { useHistory } from '@/contexts/HistoryContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, TrendingUp, Eye, Download } from 'lucide-react';
import historyBg from '@/assets/history-bg.jpg';

const HistoryPage = () => {
  const { language } = useLanguage();
  const { history } = useHistory();

  // Use real history data from context
  const historyData = history.map(record => ({
    id: record.id,
    date: new Date(record.created_at).toLocaleDateString(),
    crop: record.crop,
    location: record.location,
    predicted_yield: `${record.predicted_yield} tons/hectare`,
    actual_yield: "Pending", // Would come from actual harvest data
    accuracy: "Pending",
    status: "pending"
  }));

  const content = {
    en: {
      title: "Prediction History",
      subtitle: "Track your past predictions and accuracy",
      crop: "Crop",
      location: "Location",
      predicted: "Predicted Yield",
      actual: "Actual Yield",
      accuracy: "Accuracy",
      status: "Status",
      viewDetails: "View Details",
      download: "Download Report",
      completed: "Completed",
      pending: "Pending"
    },
    od: {
      title: "ପୂର୍ବାନୁମାନ ଇତିହାସ",
      subtitle: "ଆପଣଙ୍କ ଅତୀତର ପୂର୍ବାନୁମାନ ଏବଂ ସଠିକତା ଟ୍ରାକ୍ କରନ୍ତୁ",
      crop: "ଫସଲ",
      location: "ଅବସ୍ଥାନ",
      predicted: "ପୂର୍ବାନୁମାନିତ ଅମଳ",
      actual: "ପ୍ରକୃତ ଅମଳ",
      accuracy: "ସଠିକତା",
      status: "ସ୍ଥିତି",
      viewDetails: "ବିବରଣୀ ଦେଖନ୍ତୁ",
      download: "ରିପୋର୍ଟ ଡାଉନଲୋଡ୍",
      completed: "ସମ୍ପୂର୍ଣ୍ଣ",
      pending: "ଅପେକ୍ଷାରତ"
    }
  };

  const currentContent = content[language];

  const getStatusColor = (status: string) => {
    return status === 'completed' ? 'bg-primary' : 'bg-warning-orange';
  };

  const getStatusText = (status: string) => {
    return status === 'completed' ? currentContent.completed : currentContent.pending;
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={historyBg} 
          alt="Digital archive background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
      </div>
      
      <Navbar />
      
      <div className="relative z-10 pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 animate-slide-up">
            <h1 className="text-section text-foreground mb-4">{currentContent.title}</h1>
            <p className="text-xl text-muted-foreground">{currentContent.subtitle}</p>
          </div>

          <div className="space-y-6">
            {historyData.map((item, index) => (
              <Card 
                key={item.id} 
                className="shadow-crop border border-border hover:shadow-earth transition-smooth backdrop-blur-lg bg-card/80 animate-scale-in hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp size={20} className="text-primary" />
                        <span>{item.crop} - {item.location}</span>
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2 text-sm text-muted-foreground">
                        <Calendar size={16} />
                        <span>{item.date}</span>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(item.status)} text-white`}>
                      {getStatusText(item.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-1">
                        {currentContent.predicted}
                      </h4>
                      <p className="text-lg font-bold text-primary">{item.predicted_yield}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-1">
                        {currentContent.actual}
                      </h4>
                      <p className="text-lg font-bold">{item.actual_yield}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-1">
                        {currentContent.accuracy}
                      </h4>
                      <p className="text-lg font-bold text-harvest-gold">{item.accuracy}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="hover:scale-105 transition-smooth">
                        <Eye size={16} className="mr-2" />
                        {currentContent.viewDetails}
                      </Button>
                      <Button variant="outline" size="sm" className="hover:scale-105 transition-smooth">
                        <Download size={16} className="mr-2" />
                        {currentContent.download}
                      </Button>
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

export default HistoryPage;