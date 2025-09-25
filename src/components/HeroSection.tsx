import React from 'react';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSectionProps {
  onTabChange: (tab: string) => void;
}

export function HeroSection({ onTabChange }: HeroSectionProps) {
  return (
    <div className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className="flex justify-center mb-16">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden bg-muted">
                <ImageWithFallback
                  src="/profile-pic.JPG"
                  alt="Tanisha Damle - Profile Picture"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-4 border-primary/20 -z-10 scale-105"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="mb-6 mt-8 text-6xl md:text-7xl lg:text-8xl font-bold" style={{ fontSize: '3rem' }}>
              Hi, I'm <span className="text-primary">Tanisha</span>
            </h1>
            <p className="mb-8 text-muted-foreground max-w-2xl mx-auto">
              I’m a passionate software engineer pursuing a B.S. in Computer Science at San José State University. 
              Here, you’ll find a selection of my technical projects that showcase my skills and creativity, along with a glimpse into some of my hobbies outside of coding.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 justify-center mb-8">
              <Button variant="outline" asChild>
                <a href="https://github.com/TanishaD111" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5 mr-2" />
                  GitHub
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://www.linkedin.com/in/tanisha-damle/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="mailto:tanishadamle111@gmail.com">
                  <Mail className="h-5 w-5 mr-2" />
                  Email
                </a>
              </Button>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 justify-center">
              <Button onClick={() => onTabChange('projects')}>
                Technical Projects
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button onClick={() => onTabChange('hobbies')}>
                Hobbies
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}