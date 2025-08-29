import React from 'react';
import { Home, Search, Library, Plus, Heart, Download, ListMusic } from 'lucide-react';
import { Button } from './ui/button';
import { mockPlaylists, mockRecentlyPlayed } from '../mock';

const Sidebar = ({ activeSection, setActiveSection }) => {
  return (
    <div className="w-72 bg-black flex flex-col h-full">
      {/* Main Navigation */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-black font-bold text-sm">S</span>
          </div>
          <span className="text-white font-bold text-xl">Spotify</span>
        </div>
        
        <nav className="space-y-4">
          <Button
            variant="ghost"
            className={`w-full justify-start text-left p-3 rounded-md hover:bg-white/10 ${
              activeSection === 'home' ? 'bg-white/10 text-white' : 'text-gray-400'
            }`}
            onClick={() => setActiveSection('home')}
          >
            <Home className="h-5 w-5 mr-3" />
            Home
          </Button>
          
          <Button
            variant="ghost"
            className={`w-full justify-start text-left p-3 rounded-md hover:bg-white/10 ${
              activeSection === 'search' ? 'bg-white/10 text-white' : 'text-gray-400'
            }`}
            onClick={() => setActiveSection('search')}
          >
            <Search className="h-5 w-5 mr-3" />
            Search
          </Button>
        </nav>
      </div>

      {/* Your Library Section */}
      <div className="flex-1 px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            className={`flex items-center gap-3 text-left p-0 hover:text-white ${
              activeSection === 'library' ? 'text-white' : 'text-gray-400'
            }`}
            onClick={() => setActiveSection('library')}
          >
            <Library className="h-5 w-5" />
            <span className="font-medium">Your Library</span>
          </Button>
          <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10 rounded-full">
            <Plus className="h-4 w-4 text-gray-400 hover:text-white" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <div className="bg-gray-900 rounded-lg p-4 mb-4">
            <h3 className="text-white font-medium mb-2">Create your first playlist</h3>
            <p className="text-gray-400 text-sm mb-3">It's easy, we'll help you</p>
            <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-4 py-2 text-sm font-medium">
              Create playlist
            </Button>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4">
            <h3 className="text-white font-medium mb-2">Let's find some podcasts to follow</h3>
            <p className="text-gray-400 text-sm mb-3">We'll keep you updated on new episodes</p>
            <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-4 py-2 text-sm font-medium">
              Browse podcasts
            </Button>
          </div>
        </div>

        {/* Playlists */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {mockPlaylists.map((playlist) => (
            <div
              key={playlist.id}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-white/10 cursor-pointer group"
            >
              <img
                src={playlist.cover}
                alt={playlist.name}
                className="w-12 h-12 rounded object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">
                  {playlist.name}
                </p>
                <p className="text-gray-400 text-xs truncate">
                  Playlist • {playlist.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Links */}
      <div className="px-6 pb-6">
        <div className="text-xs text-gray-400 space-y-2">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="#" className="hover:text-white">Legal</a>
            <a href="#" className="hover:text-white">Safety & Privacy Center</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">About Ads</a>
            <a href="#" className="hover:text-white">Accessibility</a>
          </div>
          <a href="#" className="hover:text-white block">Notice at Collection</a>
        </div>
        
        <Button variant="outline" size="sm" className="mt-4 border-gray-400 text-gray-400 hover:text-white hover:border-white bg-transparent rounded-full">
          <span className="mr-2">🌍</span>
          English
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;