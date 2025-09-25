import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    id: 1,
    title: "Core Retail Banking Application",
    description: "A full-stack banking application with customer and admin views, secure authentication, and core transaction features.",
    image: "/bank-app.jpg",
    technologies: ["JavaScript", "React", "Vite", "Django", "AWS", "Agile"],
    liveUrl: "https://www.youtube.com/watch?v=sortpnx6NxI",
    githubUrl: "https://github.com/ShangchenHsieh/nimbus-cloud-banking"
  },
  {
    id: 2,
    title: "Adobe Flux",
    description: "An innovative Adobe product interface prototype that better integrates generative AI into creative workflows, validated through user research and usability testing.",
    image: "/adobe-flux.jpg",
    technologies: ["Figma", "FigJam", "Wireframing", "Prototyping", "Adobe Illustrator"],
    liveUrl: "https://www.figma.com/proto/lpRCFg2slwEha0emH4ngzL/Adobe-GenAi--Copy-?node-id=771-17437&t=kmgAflBNedAZtibb-1&scaling=min-zoom&content-scaling=fixed&page-id=728%3A623"
  },
  {
    id: 3,
    title: "Image-Based Malware Classification",
    description: "A machine learning model on the Malevis dataset to classify malware into 25 types, with performance evaluated through visualization and key metrics (ROC/AUC, precision, recall).",
    image: "/malware-project.jpg",
    technologies: ["Python", ", TensorFlow", "NumPy", "Pandas", "scikit-learn"],
    liveUrl: "https://drive.google.com/file/d/1mPzk12by42spcgcWEBdBU8wI7BNnWVFT/view?usp=sharing"
  },
  {
    id: 4,
    title: "Python Learner App",
    description: "A web-based Python learning platform with user login, progress tracking, interactive coding exercises, and real-time feedback for students I tutor.",
    image: "/python-learner.jpg",
    technologies: ["TailwindCSS", "TypeScript", "Firebase", "Figma Make", "Pyodide"],
    liveUrl: "https://drive.google.com/file/d/1L7-JGj00hBr_R-7b-JsaexVc_pBoT9DN/view?usp=sharing",
    githubUrl: "https://github.com/TanishaD111/python-code-learning-app"
  }
];

export function ProjectsSection() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Technical Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in web development, 
            machine learning/artificial intelligence, and user experience design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="flex gap-2">
                <Button size="sm" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {project.id === 2 ? "Figma Prototype" : project.id === 3 ? "Report" : "Live Demo"}
                  </a>
                </Button>
                {project.id !== 2 && project.id !== 3 && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}