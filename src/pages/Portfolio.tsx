import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { motion, easeOut } from 'framer-motion'; // Added framer-motion for advanced animations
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
              Our Portfolio
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
              variants={itemVariants}
            >
              Explore our collection of successful projects showcasing our expertise 
              in web development and architectural design.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Filter Section with animated buttons */}
      <motion.section 
        className="py-12 bg-background/90 border-b border-border"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            variants={containerVariants}
          >
            {categories.map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
              >
                <Button
                  variant={filter === category.id ? 'hero' : 'outline'}
                  onClick={() => setFilter(category.id)}
                  className="shadow-md hover:shadow-lg transition-shadow"
                >
                  {category.name}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Grid with enhanced card animations */}
      <motion.section 
        className="py-20 bg-background/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <Card className="group shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <motion.img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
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
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                        >
                          <Badge variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                    <Button variant="ghost" className="group-hover:text-primary transition-colors p-0" asChild>
                      <Link to={`/portfolio/${project.id}`}>
                        View Details <ExternalLink className="ml-2" size={16} />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section with individual item animations */}
      <motion.section 
        className="py-20 bg-secondary/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            variants={containerVariants}
          >
            {[
              { value: '50+', label: 'Projects Completed' },
              { value: '25+', label: 'Happy Clients' },
              { value: '5+', label: 'Years Experience' },
              { value: '100%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="bg-primary/20 backdrop-blur-sm rounded-2xl p-8 shadow-lg" // Glassmorphism effect
                variants={itemVariants}
                whileHover={hoverVariants.hover}
              >
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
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
              Ready to Create Your Next Project?
            </motion.h2>
            <motion.p 
              className="text-xl mb-8"
              variants={itemVariants}
            >
              Join our satisfied clients and let us bring your vision to life with our proven expertise.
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
              <Button 
                variant="outline" 
                size="lg" 
                className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 hover:text-accent-foreground shadow-xl hover:shadow-2xl transition-shadow" 
                asChild
              >
                <Link to="/services">Our Services</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Portfolio;