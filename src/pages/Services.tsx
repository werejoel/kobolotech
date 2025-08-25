import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Code, 
  Building, 
  Smartphone, 
  Palette, 
  Database, 
  Settings,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { motion, easeOut } from 'framer-motion'; // Added framer-motion for advanced animations

const Services = () => {
  const webServices = [
    {
      icon: Code,
      title: 'Custom Web Development',
      description: 'Full-stack web applications using modern frameworks like React, Node.js, and Python.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Optimized', 'Cross-browser Compatible']
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['React Native', 'Flutter', 'Progressive Web Apps', 'App Store Deployment']
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user interfaces that provide exceptional user experiences.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'User Testing']
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust server-side solutions with databases, APIs, and cloud integration.',
      features: ['API Development', 'Database Design', 'Cloud Deployment', 'Security Implementation']
    },
  ];

  const archServices = [
    {
      icon: Building,
      title: 'Residential Design',
      description: 'Custom home designs that reflect your lifestyle and preferences.',
      features: ['Floor Planning', '3D Visualization', 'Interior Design', 'Landscape Planning']
    },
    {
      icon: Building,
      title: 'Commercial Architecture',
      description: 'Professional commercial spaces designed for functionality and aesthetics.',
      features: ['Office Buildings', 'Retail Spaces', 'Industrial Design', 'Mixed-Use Development']
    },
    {
      icon: Settings,
      title: 'Renovation & Remodeling',
      description: 'Transform existing spaces with modern, functional design solutions.',
      features: ['Space Optimization', 'Modern Updates', 'Structural Analysis', 'Code Compliance']
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Complete interior design services from concept to completion.',
      features: ['Color Schemes', 'Furniture Selection', 'Lighting Design', 'Décor Planning']
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your vision, requirements, and goals through detailed consultation.'
    },
    {
      step: '02',
      title: 'Design & Development',
      description: 'Our team creates detailed designs and begins development with regular progress updates.'
    },
    {
      step: '03',
      title: 'Testing & Refinement',
      description: 'Rigorous testing and quality assurance to ensure everything meets our high standards.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'Project launch with ongoing support and maintenance to ensure continued success.'
    },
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
              Our Services
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
              variants={itemVariants}
            >
              Comprehensive web development and architectural design solutions 
              tailored to your unique needs and vision.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Web Development Services with modern card design and animations */}
      <motion.section 
        className="py-20 bg-background/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Web Development Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Creating digital experiences that engage, convert, and grow your business online.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
          >
            {webServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <Card className="group shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      <service.icon className="mb-4 text-primary" size={40} />
                    </motion.div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-lg">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <motion.li 
                          key={idx} 
                          className="flex items-center text-muted-foreground"
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                        >
                          <CheckCircle size={16} className="mr-2 text-primary" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Architectural Services with enhanced animations */}
      <motion.section 
        className="py-20 bg-secondary/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Architectural Design Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Innovative architectural solutions that blend functionality with aesthetic appeal.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
          >
            {archServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <Card className="group shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      <service.icon className="mb-4 text-primary" size={40} />
                    </motion.div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-lg">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <motion.li 
                          key={idx} 
                          className="flex items-center text-muted-foreground"
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                        >
                          <CheckCircle size={16} className="mr-2 text-primary" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Process Section with animated steps */}
      <motion.section 
        className="py-20 bg-background/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery from concept to completion.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {process.map((step, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                variants={itemVariants}
                whileHover={hoverVariants.hover}
              >
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section with animated buttons */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-accent to-primary text-accent-foreground"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="max-w-3xl mx-auto" variants={containerVariants}>
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              variants={itemVariants}
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.p 
              className="text-xl mb-8"
              variants={itemVariants}
            >
              Let's discuss your requirements and create a solution that exceeds your expectations.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={itemVariants}
            >
              <Button variant="hero" size="lg" className="shadow-xl hover:shadow-2xl transition-shadow" asChild>
                <Link to="/contact">
                  Get Started <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 hover:text-accent-foreground shadow-xl hover:shadow-2xl transition-shadow" 
                asChild
              >
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Services;