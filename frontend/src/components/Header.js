import React from 'react';
import { Search, ChevronLeft, ChevronRight, Bell, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Header = ({ onSearch, searchQuery }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-black">
      {/* Navigation */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="p-2 rounded-full bg-black/40 hover:bg-black/60">
            <ChevronLeft className="h-4 w-4 text-white" />
          </Button>
          <Button variant="ghost" size="sm" className="p-2 rounded-full bg-black/40 hover:bg-black/60">
            <ChevronRight className="h-4 w-4 text-white" />
          </Button>
        </div>
        
        {/* Search Bar */}
        <div className="relative flex items-center w-96">
          <Search className="absolute left-3 h-4 w-4 text-gray-400" />
          <Input
            type="search"
            placeholder="What do you want to play?"
            className="pl-10 bg-white/10 border-0 text-white placeholder:text-gray-400 focus:bg-white/20 rounded-full"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" className="text-white hover:text-green-500 font-medium">
          Premium
        </Button>
        <Button variant="ghost" size="sm" className="text-white hover:text-green-500 font-medium">
          Support
        </Button>
        <Button variant="ghost" size="sm" className="text-white hover:text-green-500 font-medium">
          Download
        </Button>
        
        <Button variant="ghost" size="sm" className="p-2 rounded-full hover:bg-white/10">
          <Bell className="h-4 w-4 text-white" />
        </Button>
        
        <Button variant="ghost" size="sm" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
          <User className="h-4 w-4 text-white" />
        </Button>
        
        <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6 py-2 font-medium">
          Log in
        </Button>
      </div>
    </header>
  );
};

export default Header;