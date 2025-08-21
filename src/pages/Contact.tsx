import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare,
  Send,
  CheckCircle
} from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'info@koboko.com',
      subDetails: 'We reply within 24 hours',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+256 700 123 456',
      subDetails: 'Mon-Fri 8AM-6PM',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: 'Koboko District',
      subDetails: 'Northern Uganda',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: 'Mon - Fri: 8AM - 6PM',
      subDetails: 'Sat: 9AM - 2PM',
    },
  ];

  const services = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'E-Commerce Solutions',
    'Residential Architecture',
    'Commercial Architecture',
    'Interior Design',
    'Consultation',
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Ready to start your project? We'd love to hear from you. 
              Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-slide-up">
              <Card className="elegant-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <MessageSquare className="mr-3 text-primary" size={28} />
                    Send Us a Message
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          placeholder="+256 700 123 456"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service">Service Required</Label>
                        <Select value={formData.service} onValueChange={(value) => handleChange('service', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service} value={service}>
                                {service}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project requirements..."
                        className="min-h-[120px]"
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        required
                      />
                    </div>

                    <Button type="submit" variant="hero" size="lg" className="w-full">
                      Send Message <Send className="ml-2" size={20} />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8 animate-slide-up">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Contact Information
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  We're here to help you bring your vision to life. Reach out to us 
                  through any of the following channels.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="hover:scale-105 smooth-transition elegant-shadow">
                    <CardContent className="p-6">
                      <info.icon className="mb-4 text-primary" size={32} />
                      <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                      <p className="text-foreground font-medium">{info.details}</p>
                      <p className="text-muted-foreground text-sm">{info.subDetails}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Why Choose Us */}
              <Card className="hero-gradient text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-2xl">Why Choose Us?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle size={20} className="text-accent mt-1" />
                      <div>
                        <h4 className="font-semibold">Fast Response Time</h4>
                        <p className="text-primary-foreground/80">We respond to all inquiries within 24 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle size={20} className="text-accent mt-1" />
                      <div>
                        <h4 className="font-semibold">Expert Team</h4>
                        <p className="text-primary-foreground/80">Experienced professionals in both web and architecture</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle size={20} className="text-accent mt-1" />
                      <div>
                        <h4 className="font-semibold">Quality Guarantee</h4>
                        <p className="text-primary-foreground/80">We ensure all projects meet the highest standards</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Find Us Here
            </h2>
            <p className="text-xl text-muted-foreground">
              Located in the heart of Koboko District, Northern Uganda
            </p>
          </div>
          
          <div className="bg-muted rounded-2xl p-8 text-center animate-scale-in">
            <MapPin className="mx-auto mb-4 text-primary" size={48} />
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Koboko District Office
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Northern Uganda<br />
              Near Koboko Town Council
            </p>
            <Button variant="outline" asChild>
              <a 
                href="https://maps.google.com/?q=Koboko,Uganda" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                View on Google Maps
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;