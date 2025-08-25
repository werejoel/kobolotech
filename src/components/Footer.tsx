import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence, easeOut } from 'framer-motion';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Animation variants for scroll-to-top button
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: easeOut } },
    hover: { scale: 1.1, transition: { duration: 0.2 } }
  };

  return (
    <footer className="bg-primary text-primary-foreground relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">K</span>
              </div>
              <span className="text-2xl font-bold">Koboko</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Professional web development and architectural solutions company delivering 
              innovative designs and cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Facebook size={20} className="hover:text-accent transition-colors cursor-pointer" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter size={20} className="hover:text-accent transition-colors cursor-pointer" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} className="hover:text-accent transition-colors cursor-pointer" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Instagram size={20} className="hover:text-accent transition-colors cursor-pointer" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/about" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                About Us
              </Link>
              <Link to="/services" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Services
              </Link>
              <Link to="/portfolio" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Projects
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <div className="space-y-2">
              <p className="text-primary-foreground/80">Web Development</p>
              <p className="text-primary-foreground/80">UI/UX Design</p>
              <p className="text-primary-foreground/80">Architectural Design</p>
              <p className="text-primary-foreground/80">Consultation</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-accent" />
                <span className="text-primary-foreground/80">koboko.it.engineering@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-accent" />
                <span className="text-primary-foreground/80">+254103282066 & +256789251487</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent mt-1" />
                <span className="text-primary-foreground/80">
                  Nairobi Kasarani and Kampala, Uganda
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2025 Koboko Web and Architectural Solutions. All rights reserved.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            className="fixed bottom-8 right-8 z-50"
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            whileHover="hover"
          >
            <Button
              variant="accent"
              size="icon"
              className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl transition-shadow bg-accent/90 hover:bg-accent"
              onClick={scrollToTop}
              aria-label="Scroll to top"
            >
              <ChevronUp size={24} className="text-accent-foreground" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;