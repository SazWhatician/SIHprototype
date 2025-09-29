import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import CitySelector from '@/components/CitySelector';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, MapPin, FileText, Send } from 'lucide-react';
import FileUpload from '@/components/FileUpload';
import { cropTypesData } from '@/services/weatherService';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import reportBg from '@/assets/report-bg.jpg';

const ReportPage = () => {
  const { language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [soilData, setSoilData] = useState({
    ph: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    organic_matter: '',
    moisture: '',
    location: '',
    crop_type: ''
  });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const content = {
    en: {
      title: "Soil Analysis & Crop Prediction",
      subtitle: "Get AI-powered insights for your farm",
      manualEntry: "Manual Entry",
      documentUpload: "Document Upload",
      soilParameters: "Soil Parameters",
      location: "Location",
      cropType: "Crop Type",
      uploadDocument: "Upload Soil Report",
      analyze: "Analyze & Predict",
      selectLocation: "Select your location",
      selectCrop: "Select crop type"
    },
    od: {
      title: "ମାଟି ବିଶ୍ଳେଷଣ ଏବଂ ଫସଲ ପୂର୍ବାନୁମାନ",
      subtitle: "ଆପଣଙ୍କ ଚାଷ ପାଇଁ AI-ଚାଳିତ ଅନ୍ତର୍ଦୃଷ୍ଟି ପାଆନ୍ତୁ",
      manualEntry: "ମାନୁଆଲ ଏଣ୍ଟ୍ରି",
      documentUpload: "ଡକୁମେଣ୍ଟ ଅପଲୋଡ",
      soilParameters: "ମାଟି ପରାମିତି",
      location: "ଅବସ୍ଥାନ",
      cropType: "ଫସଲ ପ୍ରକାର",
      uploadDocument: "ମାଟି ରିପୋର୍ଟ ଅପଲୋଡ କରନ୍ତୁ",
      analyze: "ବିଶ୍ଳେଷଣ ଏବଂ ପୂର୍ବାନୁମାନ",
      selectLocation: "ଆପଣଙ୍କ ଅବସ୍ଥାନ ବାଛନ୍ତୁ",
      selectCrop: "ଫସଲ ପ୍ରକାର ବାଛନ୍ତୁ"
    }
  };

  const currentContent = content[language];

  const handleAnalyze = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Analysis Complete",
        description: "Your crop prediction report is ready!",
      });
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={reportBg} 
          alt="Agricultural laboratory background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
      </div>
      
      <Navbar />
      
      <div className="relative z-10 pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 animate-slide-up">
            <h1 className="text-section text-foreground mb-4">{currentContent.title}</h1>
            <p className="text-xl text-muted-foreground">{currentContent.subtitle}</p>
          </div>

          <Card className="shadow-crop border border-border backdrop-blur-lg bg-card/80 animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText size={24} className="text-primary" />
                <span>{currentContent.soilParameters}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="manual" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="manual">{currentContent.manualEntry}</TabsTrigger>
                  <TabsTrigger value="upload">{currentContent.documentUpload}</TabsTrigger>
                </TabsList>

                <TabsContent value="manual" className="space-y-6 mt-6 animate-fade-in">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="ph">pH Level</Label>
                        <Input
                          id="ph"
                          type="number"
                          step="0.1"
                          placeholder="6.5"
                          value={soilData.ph}
                          onChange={(e) => setSoilData({...soilData, ph: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="nitrogen">Nitrogen (kg/ha)</Label>
                        <Input
                          id="nitrogen"
                          type="number"
                          placeholder="120"
                          value={soilData.nitrogen}
                          onChange={(e) => setSoilData({...soilData, nitrogen: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phosphorus">Phosphorus (kg/ha)</Label>
                        <Input
                          id="phosphorus"
                          type="number"
                          placeholder="40"
                          value={soilData.phosphorus}
                          onChange={(e) => setSoilData({...soilData, phosphorus: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="potassium">Potassium (kg/ha)</Label>
                        <Input
                          id="potassium"
                          type="number"
                          placeholder="80"
                          value={soilData.potassium}
                          onChange={(e) => setSoilData({...soilData, potassium: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="organic_matter">Organic Matter (%)</Label>
                        <Input
                          id="organic_matter"
                          type="number"
                          step="0.1"
                          placeholder="2.5"
                          value={soilData.organic_matter}
                          onChange={(e) => setSoilData({...soilData, organic_matter: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="moisture">Moisture Content (%)</Label>
                        <Input
                          id="moisture"
                          type="number"
                          placeholder="25"
                          value={soilData.moisture}
                          onChange={(e) => setSoilData({...soilData, moisture: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="location">{currentContent.location}</Label>
                      <CitySelector 
                        value={soilData.location || ''}
                        onChange={(value) => setSoilData({...soilData, location: value})}
                        placeholder={currentContent.selectLocation}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <Label htmlFor="crop_type">{currentContent.cropType}</Label>
                      <Select onValueChange={(value) => setSoilData({...soilData, crop_type: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder={currentContent.selectCrop} />
                        </SelectTrigger>
                        <SelectContent>
                          {cropTypesData.map((crop) => (
                            <SelectItem key={crop.en} value={crop.en.toLowerCase()}>
                              {crop[language]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="upload" className="space-y-6 mt-6 animate-fade-in">
                  <FileUpload 
                    onFileSelect={setUploadedFile}
                    acceptedTypes=".pdf,.jpg,.jpeg,.png"
                    maxSizeMB={10}
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="upload-location">{currentContent.location}</Label>
                      <CitySelector 
                        value={soilData.location || ''}
                        onChange={(value) => setSoilData({...soilData, location: value})}
                        placeholder={currentContent.selectLocation}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <Label htmlFor="upload-crop">{currentContent.cropType}</Label>
                      <Select onValueChange={(value) => setSoilData({...soilData, crop_type: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder={currentContent.selectCrop} />
                        </SelectTrigger>
                        <SelectContent>
                          {cropTypesData.map((crop) => (
                            <SelectItem key={crop.en} value={crop.en.toLowerCase()}>
                              {crop[language]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>

                <div className="flex justify-center pt-6">
                  <Button 
                    size="lg"
                    onClick={handleAnalyze}
                    disabled={isLoading}
                    className="bg-primary hover:bg-primary-glow transition-smooth shadow-crop animate-glow hover:scale-105"
                  >
                    <Send size={20} className="mr-2" />
                    {isLoading ? "Analyzing..." : currentContent.analyze}
                  </Button>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReportPage;