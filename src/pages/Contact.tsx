import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import contactBg from '@/assets/contact-bg.jpg';

const Contact = () => {
  const { language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const content = {
    en: {
      title: "Get in Touch",
      subtitle: "We're here to help with your farming needs",
      contactInfo: "Contact Information",
      sendMessage: "Send Message",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      message: "Message",
      namePlaceholder: "Enter your full name",
      emailPlaceholder: "Enter your email address",
      phonePlaceholder: "Enter your phone number",
      messagePlaceholder: "How can we help you?",
      submit: "Send Message"
    },
    od: {
      title: "ଯୋଗାଯୋଗ କରନ୍ତୁ",
      subtitle: "ଆପଣଙ୍କ ଚାଷର ଆବଶ୍ୟକତା ପାଇଁ ଆମେ ଏଠାରେ ଅଛୁ",
      contactInfo: "ଯୋଗାଯୋଗ ସୂଚନା",
      sendMessage: "ବାର୍ତ୍ତା ପଠାନ୍ତୁ",
      name: "ପୂର୍ଣ୍ଣ ନାମ",
      email: "ଇମେଲ ଠିକଣା",
      phone: "ଫୋନ ନମ୍ବର",
      message: "ବାର୍ତ୍ତା",
      namePlaceholder: "ଆପଣଙ୍କ ପୂର୍ଣ୍ଣ ନାମ ଲେଖନ୍ତୁ",
      emailPlaceholder: "ଆପଣଙ୍କ ଇମେଲ ଠିକଣା ଲେଖନ୍ତୁ",
      phonePlaceholder: "ଆପଣଙ୍କ ଫୋନ ନମ୍ବର ଲେଖନ୍ତୁ",
      messagePlaceholder: "ଆମେ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବା?",
      submit: "ବାର୍ତ୍ତା ପଠାନ୍ତୁ"
    }
  };

  const currentContent = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We'll get back to you soon!",
      });
      setForm({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={contactBg} 
          alt="Agricultural office background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
      </div>
      
      <Navbar />
      
      <div className="relative z-10 pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-section text-foreground mb-4">{currentContent.title}</h1>
            <p className="text-xl text-muted-foreground">{currentContent.subtitle}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="animate-scale-in">
              <Card className="shadow-crop border border-border backdrop-blur-lg bg-card/80 hover:shadow-earth transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Mail size={24} className="text-primary" />
                    <span>{currentContent.contactInfo}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4 hover:scale-105 transition-smooth">
                    <div className="bg-primary/10 p-3 rounded-full animate-float">
                      <Phone size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Phone</h3>
                      <p className="text-muted-foreground">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 hover:scale-105 transition-smooth">
                    <div className="bg-primary/10 p-3 rounded-full animate-float" style={{ animationDelay: '1s' }}>
                      <Mail size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">support@amachasi.com</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 hover:scale-105 transition-smooth">
                    <div className="bg-primary/10 p-3 rounded-full animate-float" style={{ animationDelay: '2s' }}>
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Address</h3>
                      <p className="text-muted-foreground">
                        Agricultural Technology Center<br />
                        Bhubaneswar, Odisha 751001
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in">
              <Card className="shadow-crop border border-border backdrop-blur-lg bg-card/80 hover:shadow-earth transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send size={24} className="text-primary" />
                    <span>{currentContent.sendMessage}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">{currentContent.name}</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder={currentContent.namePlaceholder}
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">{currentContent.email}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={currentContent.emailPlaceholder}
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">{currentContent.phone}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder={currentContent.phonePlaceholder}
                        value={form.phone}
                        onChange={(e) => setForm({...form, phone: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">{currentContent.message}</Label>
                      <Textarea
                        id="message"
                        placeholder={currentContent.messagePlaceholder}
                        value={form.message}
                        onChange={(e) => setForm({...form, message: e.target.value})}
                        className="min-h-32"
                        required
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-glow transition-smooth animate-glow hover:scale-105"
                      disabled={isLoading}
                    >
                      <Send size={20} className="mr-2" />
                      {isLoading ? "Sending..." : currentContent.submit}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;