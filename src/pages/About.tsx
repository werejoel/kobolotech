import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Award, ArrowRight } from 'lucide-react';
import { motion, easeOut } from 'framer-motion'; 

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'We stay at the forefront of technology and design trends to deliver cutting-edge solutions.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with our clients to understand their vision and exceed expectations.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Quality is our cornerstone. We deliver nothing short of exceptional results.',
    },
  ];

  const team = [
    {
      name: 'Mr. King Fahad',
      role: 'Team Lead & Architect',
      description: 'Over 8 years of experience in modern architectural design and sustainable building solutions.',
    },
    {
      name: 'Were Joel',
      role: 'Web Developer',
      description: 'Full-stack developer specializing in React, Node.js,C#, and modern web technologies.',
    },
    {
      name: 'John Okello',
      role: 'UI/UX Designer',
      description: 'Creative designer passionate about creating intuitive and beautiful user experiences.',
    },
  ];

  // Animation variants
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
      {/* Hero Section*/}
      <motion.section 
        className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground" // Modern gradient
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
              About Koboko Solutions
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
              variants={itemVariants}
            >
              We are a dynamic team of creative professionals dedicated to transforming 
              ideas into remarkable digital and architectural realities.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Story Section with modern layout and animations */}
      <motion.section 
        className="py-20 bg-background/90"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="max-w-4xl mx-auto" variants={containerVariants}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2019 in the heart of Koboko District, Northern Uganda, our company 
                    emerged from a shared vision to bridge the gap between innovative technology 
                    and timeless architectural design.
                  </p>
                  <p>
                    What started as a small team of passionate designers and developers has grown 
                    into a trusted partner for businesses and individuals seeking to create 
                    exceptional digital experiences and architectural spaces.
                  </p>
                  <p>
                    Today, we proudly serve clients across Uganda and beyond, delivering projects 
                    that combine functionality, beauty, and sustainability.
                  </p>
                </div>
              </motion.div>
              <motion.div 
                className="bg-secondary/80 rounded-2xl p-8 shadow-lg" // Glassmorphism effect
                variants={itemVariants}
                whileHover={hoverVariants.hover}
              >
                <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  To empower businesses and communities through innovative web solutions and 
                  architectural designs that inspire, function beautifully, and create lasting value.
                </p>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Our Vision</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the leading creative solutions company in East Africa, recognized for 
                  our innovation, quality, and commitment to transforming communities through design.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Values Section with enhanced card design and animations */}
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
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do and shape our relationships with clients and communities.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <Card className="text-center shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      <value.icon className="mx-auto mb-4 text-primary" size={48} />
                    </motion.div>
                    <CardTitle className="text-2xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-lg">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Team Section with avatar animations */}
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
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Talented professionals passionate about creating exceptional solutions for our clients.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <Card className="text-center shadow-xl border-none bg-white dark:bg-secondary/80 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <motion.div 
                      className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center"
                      initial={{ rotate: 0 }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-2xl font-bold text-primary-foreground">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </motion.div>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <CardDescription className="text-primary font-semibold">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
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
              Let's Build Something Amazing Together
            </motion.h2>
            <motion.p 
              className="text-xl mb-8"
              variants={itemVariants}
            >
              Ready to start your next project? We'd love to hear about your vision 
              and discuss how we can bring it to life.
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

export default About;