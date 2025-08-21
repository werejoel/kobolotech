import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 accent-gradient rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">K</span>
              </div>
              <span className="text-2xl font-bold">Koboko</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Professional web development and architectural solutions company delivering 
              innovative designs and cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="hover:text-accent smooth-transition cursor-pointer" />
              <Twitter size={20} className="hover:text-accent smooth-transition cursor-pointer" />
              <Linkedin size={20} className="hover:text-accent smooth-transition cursor-pointer" />
              <Instagram size={20} className="hover:text-accent smooth-transition cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-primary-foreground/80 hover:text-accent smooth-transition">
                Home
              </Link>
              <Link to="/about" className="block text-primary-foreground/80 hover:text-accent smooth-transition">
                About Us
              </Link>
              <Link to="/services" className="block text-primary-foreground/80 hover:text-accent smooth-transition">
                Services
              </Link>
              <Link to="/portfolio" className="block text-primary-foreground/80 hover:text-accent smooth-transition">
                Portfolio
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
                <span className="text-primary-foreground/80">info@koboko.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-accent" />
                <span className="text-primary-foreground/80">+256 700 123 456</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent mt-1" />
                <span className="text-primary-foreground/80">
                  Koboko District, Northern Uganda
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 Koboko Web and Architectural Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;