import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Heart, 
  Volume2, 
  Maximize2,
  Mic2,
  ListMusic,
  Monitor
} from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { mockCurrentSong } from '../mock';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(45);
  const [volume, setVolume] = useState(50);
  const [isLiked, setIsLiked] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= mockCurrentSong.totalTime) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 p-3">
      <div className="flex items-center justify-between">
        {/* Currently Playing */}
        <div className="flex items-center gap-3 w-1/4 min-w-0">
          <img
            src={mockCurrentSong.cover}
            alt={mockCurrentSong.album}
            className="w-14 h-14 rounded object-cover"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-white text-sm font-medium truncate">
              {mockCurrentSong.title}
            </h4>
            <p className="text-gray-400 text-xs truncate">
              {mockCurrentSong.artist}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-white/10"
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart 
              className={`h-4 w-4 ${isLiked ? 'text-green-500 fill-green-500' : 'text-gray-400'}`} 
            />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 w-2/4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="p-2 hover:bg-white/10"
              onClick={() => setIsShuffle(!isShuffle)}
            >
              <Shuffle className={`h-4 w-4 ${isShuffle ? 'text-green-500' : 'text-gray-400'}`} />
            </Button>
            
            <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
              <SkipBack className="h-4 w-4 text-gray-400" />
            </Button>
            
            <Button
              size="sm"
              className="w-8 h-8 rounded-full bg-white hover:bg-gray-200"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 text-black" />
              ) : (
                <Play className="h-4 w-4 text-black fill-black" />
              )}
            </Button>
            
            <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
              <SkipForward className="h-4 w-4 text-gray-400" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="p-2 hover:bg-white/10"
              onClick={() => setIsRepeat(!isRepeat)}
            >
              <Repeat className={`h-4 w-4 ${isRepeat ? 'text-green-500' : 'text-gray-400'}`} />
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center gap-2 w-full max-w-md">
            <span className="text-gray-400 text-xs">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[currentTime]}
              onValueChange={([value]) => setCurrentTime(value)}
              max={mockCurrentSong.totalTime}
              step={1}
              className="flex-1"
            />
            <span className="text-gray-400 text-xs">
              {formatTime(mockCurrentSong.totalTime)}
            </span>
          </div>
        </div>

        {/* Volume and Additional Controls */}
        <div className="flex items-center gap-3 w-1/4 justify-end">
          <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
            <Mic2 className="h-4 w-4 text-gray-400" />
          </Button>
          
          <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
            <ListMusic className="h-4 w-4 text-gray-400" />
          </Button>
          
          <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
            <Monitor className="h-4 w-4 text-gray-400" />
          </Button>
          
          <div className="flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-gray-400" />
            <Slider
              value={[volume]}
              onValueChange={([value]) => setVolume(value)}
              max={100}
              step={1}
              className="w-20"
            />
          </div>
          
          <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
            <Maximize2 className="h-4 w-4 text-gray-400" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;