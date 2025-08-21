import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Award, ArrowRight } from 'lucide-react';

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
      name: 'Alex Mukisa',
      role: 'Lead Architect',
      description: 'Over 8 years of experience in modern architectural design and sustainable building solutions.',
    },
    {
      name: 'Sarah Namono',
      role: 'Senior Web Developer',
      description: 'Full-stack developer specializing in React, Node.js, and modern web technologies.',
    },
    {
      name: 'John Okello',
      role: 'UI/UX Designer',
      description: 'Creative designer passionate about creating intuitive and beautiful user experiences.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Koboko Solutions
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              We are a dynamic team of creative professionals dedicated to transforming 
              ideas into remarkable digital and architectural realities.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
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
              </div>
              <div className="bg-secondary rounded-2xl p-8">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do and shape our relationships with clients and communities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:scale-105 smooth-transition elegant-shadow animate-scale-in">
                <CardHeader>
                  <value.icon className="mx-auto mb-4 text-primary" size={48} />
                  <CardTitle className="text-2xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-lg">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Talented professionals passionate about creating exceptional solutions for our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:scale-105 smooth-transition elegant-shadow animate-scale-in">
                <CardHeader>
                  <div className="w-24 h-24 hero-gradient rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 accent-gradient text-accent-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-xl mb-8">
              Ready to start your next project? We'd love to hear about your vision 
              and discuss how we can bring it to life.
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

export default About;