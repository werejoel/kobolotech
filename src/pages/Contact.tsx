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
import { motion, easeOut } from 'framer-motion'; // Added framer-motion for advanced animations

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
      details: 'koboko.it.engineering@gmail.com',
      subDetails: 'We reply within 24 hours',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+254103282066 & +256789251487',
      subDetails: 'Mon-Fri 8AM-6PM',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: 'Nairobi Kasarani and Kampala, Uganda',
      subDetails: 'Kenya or Uganda',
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

  // Animation variants for staggering and reveals
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } }
  };

  const hoverVariants = {
    hover: { scale: 1.05, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-background via-secondary to-background">
      {/* Hero Section with enhanced gradient and animations */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="max-w-4xl mx-auto text-center" variants={containerVariants}>
            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-xl"
              variants={itemVariants}
            >
              Get In Touch
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
              variants={itemVariants}
            >
              Ready to start your project? We'd love to hear from you. 
              Send us a message and we'll respond as soon as possible.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Form and Info */}
      <motion.section 
        className="py-20 bg-background/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-12" variants={containerVariants}>
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <Card className="shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <MessageSquare className="mr-3 text-primary" size={28} />
                    </motion.div>
                    Send Us a Message
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <motion.div className="space-y-2" variants={itemVariants}>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          required
                        />
                      </motion.div>
                      <motion.div className="space-y-2" variants={itemVariants}>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          required
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <motion.div className="space-y-2" variants={itemVariants}>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          placeholder="+256 700 123 456"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                        />
                      </motion.div>
                      <motion.div className="space-y-2" variants={itemVariants}>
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
                      </motion.div>
                    </div>

                    <motion.div className="space-y-2" variants={itemVariants}>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project requirements..."
                        className="min-h-[120px]"
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        required
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <Button 
                        type="submit" 
                        variant="hero" 
                        size="lg" 
                        className="w-full shadow-xl hover:shadow-2xl transition-shadow"
                      >
                        Send Message <Send className="ml-2" size={20} />
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div className="space-y-8" variants={itemVariants}>
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Contact Information
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  We're here to help you bring your vision to life. Reach out to us 
                  through any of the following channels.
                </p>
              </motion.div>

              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                variants={containerVariants}
              >
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                  >
                    <Card className="shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl">
                      <CardContent className="p-6">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                          <info.icon className="mb-4 text-primary" size={32} />
                        </motion.div>
                        <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                        <p className="text-foreground font-medium">{info.details}</p>
                        <p className="text-muted-foreground text-sm">{info.subDetails}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>

              {/* Why Choose Us */}
              <motion.div variants={itemVariants}>
                <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-2xl">Why Choose Us?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { title: 'Fast Response Time', desc: 'We respond to all inquiries within 24 hours' },
                        { title: 'Expert Team', desc: 'Experienced professionals in both web and architecture' },
                        { title: 'Quality Guarantee', desc: 'We ensure all projects meet the highest standards' }
                      ].map((item, index) => (
                        <motion.div 
                          key={index}
                          className="flex items-start space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <CheckCircle size={20} className="text-white mt-1" />
                          <div>
                            <h4 className="font-semibold">{item.title}</h4>
                            <p className="text-primary-foreground/80">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Map Section with animated map pin */}
      <motion.section 
        className="py-20 bg-secondary/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Find Us Here
            </h2>
            <p className="text-xl text-muted-foreground">
               Nairobi Kasarani and kampala, Uganda
            </p>
          </motion.div>
          
          <motion.div 
            className="bg-primary/20 backdrop-blur-sm rounded-2xl p-8 text-center"
            variants={itemVariants}
            whileHover={hoverVariants.hover}
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
            >
              <MapPin className="mx-auto mb-4 text-primary" size={48} />
            </motion.div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
             Nairobi Kasarani and kampala, Uganda
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Nairobi Kasarani &amp;<br />
              Kampala, Uganda
            </p>
            <Button 
              variant="outline" 
              className="shadow-md hover:shadow-lg transition-shadow"
              asChild
            >
              <a 
                href="https://maps.google.com/?q=kampala,Uganda" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                View on Google Maps
              </a>
            </Button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Contact;