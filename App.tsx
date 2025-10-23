
import React, { useState } from 'react';
import { MockupGenerator } from './components/MockupGenerator';
import { ImageStudio } from './components/ImageStudio';
import { Tabs } from './components/common/Tabs';
import type { Tab } from './types';

const WandIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-6 w-6 text-purple-400">
    <path d="M15 4V2"/>
    <path d="M15 16v-2"/>
    <path d="M8 9h2"/>
    <path d="M20 9h2"/>
    <path d="M17.8 11.8 19 13"/>
    <path d="m15 9-1-1"/>
    <path d="M11.8 17.8 13 19"/>
    <path d="m9 15-1-1"/>
    <path d="M4 20v-1.5a2.5 2.5 0 0 1 2.5-2.5h1.5"/>
    <path d="M20 4v1.5a2.5 2.5 0 0 1-2.5 2.5h-1.5"/>
  </svg>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('mockup');

  const tabs: Tab[] = [
    { id: 'mockup', label: 'Mockup Generator' },
    { id: 'studio', label: 'Image Studio' },
  ];

  const handleTabChange = (id: string) => {
    setActiveTab(id);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-2">
            <WandIcon />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              AI Mockup & Image Studio
            </h1>
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Bring your creative ideas to life. Generate stunning product mockups, create images from text, or edit photos with simple commands.
          </p>
        </header>
        
        <div className="mb-8">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
        </div>

        <div className="transition-opacity duration-300">
          {activeTab === 'mockup' && <MockupGenerator />}
          {activeTab === 'studio' && <ImageStudio />}
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm mt-8">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
