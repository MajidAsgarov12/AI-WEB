import React from 'react';
import { Play, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { mockSongs, mockArtists, mockRecentlyPlayed } from '../mock';

const MainContent = ({ activeSection, searchQuery }) => {
  const filteredSongs = mockSongs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredArtists = mockArtists.filter(artist =>
    artist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (activeSection === 'search' || searchQuery) {
    return (
      <div className="flex-1 bg-gradient-to-b from-gray-900 to-black p-6 overflow-y-auto">
        {searchQuery ? (
          <div>
            <h1 className="text-white text-3xl font-bold mb-6">
              Search results for "{searchQuery}"
            </h1>
            
            {/* Songs Results */}
            {filteredSongs.length > 0 && (
              <div className="mb-8">
                <h2 className="text-white text-xl font-semibold mb-4">Songs</h2>
                <div className="space-y-2">
                  {filteredSongs.map((song, index) => (
                    <div
                      key={song.id}
                      className="flex items-center gap-4 p-3 rounded-md hover:bg-white/10 group cursor-pointer"
                    >
                      <span className="text-gray-400 text-sm w-4">{index + 1}</span>
                      <img
                        src={song.cover}
                        alt={song.album}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-white font-medium">{song.title}</p>
                        <p className="text-gray-400 text-sm">{song.artist}</p>
                      </div>
                      <p className="text-gray-400 text-sm">{song.album}</p>
                      <p className="text-gray-400 text-sm">{song.duration}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Artists Results */}
            {filteredArtists.length > 0 && (
              <div>
                <h2 className="text-white text-xl font-semibold mb-4">Artists</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                  {filteredArtists.map((artist) => (
                    <div
                      key={artist.id}
                      className="bg-gray-800/40 p-4 rounded-lg hover:bg-gray-800/60 transition-colors cursor-pointer group"
                    >
                      <div className="relative mb-4">
                        <img
                          src={artist.image}
                          alt={artist.name}
                          className="w-full aspect-square rounded-full object-cover"
                        />
                        <Button
                          size="sm"
                          className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <Play className="h-5 w-5 text-black fill-black" />
                        </Button>
                      </div>
                      <h3 className="text-white font-medium text-center truncate">
                        {artist.name}
                      </h3>
                      <p className="text-gray-400 text-sm text-center">Artist</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <h1 className="text-white text-3xl font-bold mb-4">
              Search for artists, songs, albums, and more
            </h1>
            <p className="text-gray-400">Start typing to see results</p>
          </div>
        )}
      </div>
    );
  }

  if (activeSection === 'library') {
    return (
      <div className="flex-1 bg-gradient-to-b from-gray-900 to-black p-6 overflow-y-auto">
        <h1 className="text-white text-3xl font-bold mb-6">Your Library</h1>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {mockRecentlyPlayed.map((item) => (
            <div
              key={item.id}
              className="bg-gray-800/40 p-4 rounded-lg hover:bg-gray-800/60 transition-colors cursor-pointer group"
            >
              <div className="relative mb-4">
                <img
                  src={item.cover}
                  alt={item.name}
                  className="w-full aspect-square rounded object-cover"
                />
                <Button
                  size="sm"
                  className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Play className="h-5 w-5 text-black fill-black" />
                </Button>
              </div>
              <h3 className="text-white font-medium truncate mb-1">
                {item.name}
              </h3>
              <p className="text-gray-400 text-sm capitalize truncate">
                {item.type} {item.artist && `• ${item.artist}`}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Home section (default)
  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black p-6 overflow-y-auto">
      {/* Recently Played */}
      <div className="mb-8">
        <h2 className="text-white text-2xl font-bold mb-4">Good afternoon</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockRecentlyPlayed.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white/10 hover:bg-white/20 rounded-md cursor-pointer group transition-colors"
            >
              <img
                src={item.cover}
                alt={item.name}
                className="w-20 h-20 rounded-l-md object-cover"
              />
              <div className="flex-1 px-4 py-2">
                <h3 className="text-white font-medium truncate">{item.name}</h3>
              </div>
              <Button
                size="sm"
                className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg mr-4"
              >
                <Play className="h-5 w-5 text-black fill-black" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Songs */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-2xl font-bold">Trending songs</h2>
          <Button variant="link" className="text-gray-400 hover:text-white p-0">
            Show all
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {mockSongs.map((song) => (
            <div
              key={song.id}
              className="bg-gray-800/40 p-4 rounded-lg hover:bg-gray-800/60 transition-colors cursor-pointer group"
            >
              <div className="relative mb-4">
                <img
                  src={song.cover}
                  alt={song.album}
                  className="w-full aspect-square rounded object-cover"
                />
                <Button
                  size="sm"
                  className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Play className="h-5 w-5 text-black fill-black" />
                </Button>
              </div>
              <h3 className="text-white font-medium truncate mb-1">{song.title}</h3>
              <p className="text-gray-400 text-sm truncate">{song.artist}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Artists */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-2xl font-bold">Popular artists</h2>
          <Button variant="link" className="text-gray-400 hover:text-white p-0">
            Show all
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {mockArtists.map((artist) => (
            <div
              key={artist.id}
              className="bg-gray-800/40 p-4 rounded-lg hover:bg-gray-800/60 transition-colors cursor-pointer group"
            >
              <div className="relative mb-4">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full aspect-square rounded-full object-cover"
                />
                <Button
                  size="sm"
                  className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Play className="h-5 w-5 text-black fill-black" />
                </Button>
              </div>
              <h3 className="text-white font-medium text-center truncate">
                {artist.name}
              </h3>
              <p className="text-gray-400 text-sm text-center">Artist</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainContent;