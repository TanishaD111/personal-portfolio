import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-muted/50 py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div className="flex justify-center gap-4 mb-2">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/TanishaD111" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.linkedin.com/in/tanisha-damle/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:tanishadamle111@gmail.com">
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Tanisha Damle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}