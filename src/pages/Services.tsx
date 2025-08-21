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

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Comprehensive web development and architectural design solutions 
              tailored to your unique needs and vision.
            </p>
          </div>
        </div>
      </section>

      {/* Web Development Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Web Development Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Creating digital experiences that engage, convert, and grow your business online.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {webServices.map((service, index) => (
              <Card key={index} className="group hover:scale-105 smooth-transition elegant-shadow animate-scale-in">
                <CardHeader>
                  <service.icon className="mb-4 text-primary" size={40} />
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-muted-foreground">
                        <CheckCircle size={16} className="mr-2 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Services */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Architectural Design Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Innovative architectural solutions that blend functionality with aesthetic appeal.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {archServices.map((service, index) => (
              <Card key={index} className="group hover:scale-105 smooth-transition elegant-shadow animate-scale-in">
                <CardHeader>
                  <service.icon className="mb-4 text-primary" size={40} />
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-muted-foreground">
                        <CheckCircle size={16} className="mr-2 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery from concept to completion.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center group animate-scale-in">
                <div className="w-16 h-16 hero-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 smooth-transition">
                  <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 accent-gradient text-accent-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8">
              Let's discuss your requirements and create a solution that exceeds your expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Get Started <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent" 
                asChild
              >
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;