export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  duration: number;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
}

export const mockTracks: Track[] = [
  {
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    duration: 200000,
  },
  {
    id: "2",
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    duration: 174000,
  },
  {
    id: "3",
    title: "Levitating",
    artist: "Dua Lipa",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    duration: 203000,
  },
  {
    id: "4",
    title: "Good 4 U",
    artist: "Olivia Rodrigo",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    duration: 178000,
  },
  {
    id: "5",
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    duration: 141000,
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: "1",
    name: "Today's Top Hits",
    description: "The most played songs right now",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(0, 3),
  },
  {
    id: "2",
    name: "Discover Weekly",
    description: "Your weekly mixtape of fresh music",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(2, 5),
  },
  {
    id: "3",
    name: "Chill Hits",
    description: "Kick back to the best new and recent chill hits",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(1, 4),
  },
];

export const mockRecentlyPlayed: Track[] = mockTracks.slice(0, 4);

export const mockGenres = [
  { id: "1", name: "Pop", color: "#8E44AD" },
  { id: "2", name: "Hip-Hop", color: "#E74C3C" },
  { id: "3", name: "Rock", color: "#F39C12" },
  { id: "4", name: "Electronic", color: "#3498DB" },
  { id: "5", name: "Jazz", color: "#2ECC71" },
  { id: "6", name: "Classical", color: "#E67E22" },
];