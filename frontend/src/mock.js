// Mock data for Spotify clone

export const mockSongs = [
  {
    id: 1,
    title: "cardigan",
    artist: "Taylor Swift",
    album: "folklore",
    duration: "3:59",
    cover: "https://images.unsplash.com/photo-1587731556938-38755b4803a6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85",
    isPlaying: false,
    isLiked: true
  },
  {
    id: 2,
    title: "Stan",
    artist: "Eminem, Dido",
    album: "The Marshall Mathers LP",
    duration: "6:44",
    cover: "https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85",
    isPlaying: false,
    isLiked: false
  },
  {
    id: 3,
    title: "Man I Need",
    artist: "Olivia Dean",
    album: "Messy",
    duration: "3:42",
    cover: "https://images.unsplash.com/photo-1629923759854-156b88c433aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85",
    isPlaying: false,
    isLiked: true
  },
  {
    id: 4,
    title: "HEEL CENA",
    artist: "Westside Gunn",
    album: "Pray for Paris",
    duration: "4:15",
    cover: "https://images.unsplash.com/photo-1598909688344-fbe5e6d4c869?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85",
    isPlaying: false,
    isLiked: false
  },
  {
    id: 5,
    title: "Start Today",
    artist: "Fall Out Boy",
    album: "From Under the Cork Tree",
    duration: "3:28",
    cover: "https://images.pexels.com/photos/33581737/pexels-photo-33581737.jpeg",
    isPlaying: false,
    isLiked: true
  },
  {
    id: 6,
    title: "we can't be friends (wait for your love)",
    artist: "Ariana Grande",
    album: "eternal sunshine",
    duration: "3:48",
    cover: "https://images.pexels.com/photos/2191013/pexels-photo-2191013.jpeg",
    isPlaying: false,
    isLiked: false
  }
];

export const mockArtists = [
  {
    id: 1,
    name: "Kendrick Lamar",
    image: "https://images.unsplash.com/photo-1415886541506-6efc5e4b1786?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdHN8ZW58MHx8fHwxNzU2NDk4OTI3fDA&ixlib=rb-4.1.0&q=85",
    followers: "32,567,890"
  },
  {
    id: 2,
    name: "Drake",
    image: "https://images.unsplash.com/photo-1507246249828-b7a6c99f2ce1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxtdXNpYyUyMGFydGlzdHN8ZW58MHx8fHwxNzU2NDk4OTI3fDA&ixlib=rb-4.1.0&q=85",
    followers: "87,234,567"
  },
  {
    id: 3,
    name: "The Weeknd",
    image: "https://images.unsplash.com/photo-1501837303764-ada599fdac6c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxtdXNpYyUyMGFydGlzdHN8ZW58MHx8fHwxNzU2NDk4OTI3fDA&ixlib=rb-4.1.0&q=85",
    followers: "76,543,210"
  },
  {
    id: 4,
    name: "Morgan Wallen",
    image: "https://images.unsplash.com/photo-1690477554481-d8f79a4da0d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHw0fHxtdXNpYyUyMGFydGlzdHN8ZW58MHx8fHwxNzU2NDk4OTI3fDA&ixlib=rb-4.1.0&q=85",
    followers: "12,876,543"
  },
  {
    id: 5,
    name: "Post Malone",
    image: "https://images.pexels.com/photos/8044161/pexels-photo-8044161.jpeg",
    followers: "54,321,098"
  },
  {
    id: 6,
    name: "Rihanna",
    image: "https://images.pexels.com/photos/9001962/pexels-photo-9001962.jpeg",
    followers: "43,210,987"
  }
];

export const mockPlaylists = [
  {
    id: 1,
    name: "Liked Songs",
    description: "47 liked songs",
    cover: "https://misc.scdn.co/liked-songs/liked-songs-300.png",
    type: "playlist",
    songs: mockSongs.filter(song => song.isLiked)
  },
  {
    id: 2,
    name: "Today's Top Hits",
    description: "The biggest songs right now",
    cover: "https://images.unsplash.com/photo-1587731556938-38755b4803a6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85",
    type: "playlist",
    songs: mockSongs.slice(0, 4)
  },
  {
    id: 3,
    name: "My Mix 1",
    description: "Taylor Swift, Ariana Grande and more",
    cover: "https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85",
    type: "mix",
    songs: [mockSongs[0], mockSongs[5], mockSongs[2]]
  }
];

export const mockRecentlyPlayed = [
  {
    id: 1,
    name: "folklore",
    artist: "Taylor Swift",
    type: "album",
    cover: "https://images.unsplash.com/photo-1587731556938-38755b4803a6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    name: "Today's Top Hits",
    artist: "Spotify",
    type: "playlist",
    cover: "https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 3,
    name: "Messy",
    artist: "Olivia Dean",
    type: "album",
    cover: "https://images.unsplash.com/photo-1629923759854-156b88c433aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 4,
    name: "RapCaviar",
    artist: "Spotify",
    type: "playlist",
    cover: "https://images.unsplash.com/photo-1598909688344-fbe5e6d4c869?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxhbGJ1bSUyMGNvdmVyc3xlbnwwfHx8fDE3NTY0OTg5MjB8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 5,
    name: "Liked Songs",
    artist: "",
    type: "playlist",
    cover: "https://misc.scdn.co/liked-songs/liked-songs-300.png"
  },
  {
    id: 6,
    name: "Chill Mix",
    artist: "Made for you",
    type: "mix",
    cover: "https://images.pexels.com/photos/33581737/pexels-photo-33581737.jpeg"
  }
];

export const mockCurrentSong = {
  ...mockSongs[0],
  isPlaying: true,
  currentTime: 45,
  totalTime: 239
};