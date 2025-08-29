import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import MusicPlayer from "./components/MusicPlayer";

const SpotifyClone = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      setActiveSection('search');
    }
  };

  return (
    <div className="h-screen flex flex-col bg-black">
      {/* Header */}
      <Header onSearch={handleSearch} searchQuery={searchQuery} />
      
      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        
        {/* Main Content */}
        <MainContent 
          activeSection={activeSection} 
          searchQuery={searchQuery}
        />
      </div>
      
      {/* Music Player */}
      <MusicPlayer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SpotifyClone />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
