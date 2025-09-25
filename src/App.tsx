import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HobbiesSection } from './components/PhotographySection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HeroSection onTabChange={setActiveTab} />;
      case 'projects':
        return <ProjectsSection />;
      case 'hobbies':
        return <HobbiesSection />;
      default:
        return <HeroSection onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}