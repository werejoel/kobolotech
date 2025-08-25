import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Code, Building, Users, Star, ShieldCheck, MonitorSmartphone, Paintbrush, Rocket } from 'lucide-react';
import { motion, easeOut, easeInOut } from 'framer-motion';
import heroImage from '@/assets/back.jpg';
import webDevImage from '@/assets/web-development.jpg';
import archImage from '@/assets/architecture-design.jpg';

const Home = () => {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications using cutting-edge technologies.',
      image: webDevImage,
    },
    {
      icon: Building,
      title: 'Architectural Design',
      description: 'Innovative architectural solutions for residential and commercial projects.',
      image: archImage,
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: 'Security First',
      description: 'Robust security practices to keep your data and projects safe.'
    },
    {
      icon: MonitorSmartphone,
      title: 'Mobile Friendly',
      description: 'Fully responsive designs for all devices.'
    },
    {
      icon: Paintbrush,
      title: 'Creative UI',
      description: 'Beautiful, intuitive interfaces crafted for your brand.'
    },
    {
      icon: Rocket,
      title: 'Fast Performance',
      description: 'Optimized for speed and smooth user experience.'
    },
  ];

  const stats = [
    { icon: Users, value: '50+', label: 'Happy Clients' },
    { icon: Building, value: '25+', label: 'Projects Completed' },
    { icon: Star, value: '5', label: 'Years Experience' },
    { icon: Code, value: '100+', label: 'Websites Built' },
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
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Hero Section background and overlay */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
            scale: [1.2, 1.25, 1.2]
          }}
          transition={{
            x: { repeat: Infinity, repeatType: "loop", duration: 10, ease: easeInOut },
            y: { repeat: Infinity, repeatType: "loop", duration: 12, ease: easeInOut },
            scale: { repeat: Infinity, repeatType: "loop", duration: 15, ease: easeInOut }
          }}
        >
          <div className="absolute inset-0 bg-primary/70 backdrop-md"></div> {/* Overlay for modern glassmorphism */}
        </motion.div>
        <div className="relative z-10 text-center text-primary-foreground animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-md">
            Koboko Web &<br />
            <span className="text-accent">Architectural</span> Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed text-primary-foreground/90">
            Creating innovative digital experiences and architectural masterpieces 
            that transform visions into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="accent" 
              size="lg" 
              className="shadow-xl hover:shadow-2xl transition-shadow bg-accent/90 hover:bg-accent"
              asChild
            >
              <Link to="/portfolio">
                View Our Work <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground shadow-xl hover:shadow-2xl transition-shadow"
              asChild
            >
              <Link to="/contact">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section with scroll reveal and hover effects */}
      <motion.section 
        className="py-16 bg-background/90" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Us?</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Discover the advantages of working with Koboko Vision Craft.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {features.map((feature, idx) => (
              <motion.div 
                key={idx} 
                className="bg-white dark:bg-secondary/80 rounded-2xl p-8 shadow-md flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
                variants={itemVariants}
                whileHover={hoverVariants.hover}
              >
                <feature.icon className="mb-4 text-accent" size={36} />
                <h3 className="font-semibold text-xl mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-base">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        className="py-20 bg-background"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We specialize in creating exceptional digital and physical spaces that inspire and function beautifully.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
            variants={containerVariants}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <Card className="group shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <motion.img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center text-2xl">
                      <service.icon className="mr-3 text-primary" size={28} />
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="group-hover:text-primary transition-colors" asChild>
                      <Link to="/services">
                        Learn More <ArrowRight className="ml-2" size={16} />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center bg-primary/20 backdrop-blur-sm rounded-2xl p-8 shadow-lg"
                variants={itemVariants}
                whileHover={hoverVariants.hover}
              >
                <stat.icon className="mx-auto mb-4 text-white" size={40} />
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 bg-secondary/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-foreground mb-6"
              variants={itemVariants}
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground mb-8"
              variants={itemVariants}
            >
              Let's discuss how we can bring your vision to life with our expertise 
              in web development and architectural design.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={itemVariants}
            >
              <Button variant="hero" size="lg" className="shadow-xl hover:shadow-2xl transition-shadow" asChild>
                <Link to="/contact">
                  Start Your Project <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="shadow-xl hover:shadow-2xl transition-shadow" asChild>
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;