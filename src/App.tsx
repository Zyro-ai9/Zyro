/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Clips from './pages/Clips';
import Blog from './pages/Blog';
import CreatorHub from './pages/CreatorHub';
import Progress from './pages/Progress';
import Profile from './pages/Profile';
import { MOCK_USER } from './constants';
import { motion } from 'motion/react';

// Placeholder Pages
const PageContainer = ({ children }: { children: React.ReactNode, key?: string }) => (
  <motion.main
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="ml-60 min-h-screen p-8 bg-zyro-bg relative overflow-x-hidden"
  >
    <div 
      className="absolute inset-0 opacity-20 pointer-events-none z-0" 
      style={{ 
        background: 'radial-gradient(circle at 70% 30%, #7B2FFF 0%, transparent 50%), radial-gradient(circle at 20% 80%, #00E5FF 0%, transparent 50%)' 
      }} 
    />
    <div className="max-w-7xl mx-auto relative z-10">{children}</div>
  </motion.main>
);

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const user = MOCK_USER;

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <PageContainer key="home">
            <Home 
              onUploadClick={() => setActivePage('creator')} 
              onBrowseClick={() => setActivePage('clips')} 
            />
          </PageContainer>
        );
      case 'clips':
        return (
          <PageContainer key="clips">
            <Clips />
          </PageContainer>
        );
      case 'blog':
        return (
          <PageContainer key="blog">
             <Blog />
          </PageContainer>
        );
      case 'creator':
        return (
          <PageContainer key="creator">
            <CreatorHub />
          </PageContainer>
        );
      case 'progress':
        return (
          <PageContainer key="progress">
            <Progress />
          </PageContainer>
        );
      case 'profile':
        return (
          <PageContainer key="profile">
            <Profile />
          </PageContainer>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex bg-zyro-bg min-h-screen">
      <Sidebar activePage={activePage} setActivePage={setActivePage} user={user} />
      <AnimatePresence mode="wait">
        {renderPage()}
      </AnimatePresence>
    </div>
  );
}
