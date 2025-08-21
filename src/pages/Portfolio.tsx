import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, ArrowRight } from 'lucide-react';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'Modern Residential Villa',
      category: 'Architecture',
      description: 'A stunning 4-bedroom modern villa featuring clean lines, large windows, and sustainable design elements.',
      image: project1,
      tags: ['Residential', 'Modern', 'Sustainable'],
      year: '2024',
      type: 'architecture'
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'Complete e-commerce solution with modern UI, payment integration, and inventory management.',
      image: project2,
      tags: ['React', 'Node.js', 'E-Commerce'],
      year: '2024',
      type: 'web'
    },
    {
      id: 3,
      title: 'Corporate Office Complex',
      category: 'Architecture',
      description: 'Multi-story office building designed for optimal workspace efficiency and employee wellbeing.',
      image: project3,
      tags: ['Commercial', 'Office', 'Contemporary'],
      year: '2023',
      type: 'architecture'
    },
    {
      id: 4,
      title: 'Healthcare Management System',
      category: 'Web Development',
      description: 'Comprehensive web application for managing patient records, appointments, and medical workflows.',
      image: project2,
      tags: ['Healthcare', 'React', 'Database'],
      year: '2023',
      type: 'web'
    },
    {
      id: 5,
      title: 'Luxury Hotel Resort',
      category: 'Architecture',
      description: 'Boutique hotel design combining local architectural elements with modern luxury amenities.',
      image: project1,
      tags: ['Hospitality', 'Luxury', 'Resort'],
      year: '2023',
      type: 'architecture'
    },
    {
      id: 6,
      title: 'Educational Platform',
      category: 'Web Development',
      description: 'Interactive learning platform with video streaming, progress tracking, and student management.',
      image: project2,
      tags: ['Education', 'React', 'Video'],
      year: '2024',
      type: 'web'
    },
  ];

  const [filter, setFilter] = React.useState('all');

  const filteredProjects = projects.filter(project => 
    filter === 'all' || project.type === filter
  );

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'architecture', name: 'Architecture' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Explore our collection of successful projects showcasing our expertise 
              in web development and architectural design.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 animate-slide-up">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? 'hero' : 'outline'}
                onClick={() => setFilter(category.id)}
                className="smooth-transition"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card 
                key={project.id} 
                className="group hover:scale-105 smooth-transition elegant-shadow animate-scale-in overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="group-hover:text-primary p-0" asChild>
                    <Link to={`/portfolio/${project.id}`}>
                      View Details <ExternalLink className="ml-2" size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-primary mb-2">5+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 accent-gradient text-accent-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Create Your Next Project?
            </h2>
            <p className="text-xl mb-8">
              Join our satisfied clients and let us bring your vision to life with our proven expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Start Your Project <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent" 
                asChild
              >
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;