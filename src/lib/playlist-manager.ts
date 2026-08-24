export interface Song {
  id: string;
  title: string;
  artist: string;
  videoId: string;
  thumbnail: string;
  duration: string;
  videoObject?: any;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
  createdAt: number;
}

const STORAGE_KEY = 'ak_music_playlists';
const LIKED_KEY = 'ak_music_liked';

class PlaylistManager {
  private playlists: Playlist[] = [];
  private likedSongs: Set<string> = new Set();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const storedPlaylists = localStorage.getItem(STORAGE_KEY);
      if (storedPlaylists) {
        this.playlists = JSON.parse(storedPlaylists);
      }

      const storedLiked = localStorage.getItem(LIKED_KEY);
      if (storedLiked) {
        this.likedSongs = new Set(JSON.parse(storedLiked));
      }
    } catch (error) {
      console.error('Error loading playlists:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.playlists));
      localStorage.setItem(LIKED_KEY, JSON.stringify(Array.from(this.likedSongs)));
    } catch (error) {
      console.error('Error saving playlists:', error);
    }
  }

  // Playlist Management
  createPlaylist(name: string): Playlist {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      songs: [],
      createdAt: Date.now()
    };
    this.playlists.push(newPlaylist);
    this.saveToStorage();
    return newPlaylist;
  }

  deletePlaylist(id: string): void {
    this.playlists = this.playlists.filter(p => p.id !== id);
    this.saveToStorage();
  }

  addSongToPlaylist(playlistId: string, song: Song): void {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (playlist && !playlist.songs.some(s => s.id === song.id)) {
      playlist.songs.push(song);
      this.saveToStorage();
    }
  }

  removeSongFromPlaylist(playlistId: string, songId: string): void {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (playlist) {
      playlist.songs = playlist.songs.filter(s => s.id !== songId);
      this.saveToStorage();
    }
  }

  getPlaylists(): Playlist[] {
    return this.playlists;
  }

  getPlaylist(id: string): Playlist | undefined {
    return this.playlists.find(p => p.id === id);
  }

  // Liked Songs Management
  toggleLike(song: Song): void {
    if (this.likedSongs.has(song.id)) {
      this.likedSongs.delete(song.id);
    } else {
      this.likedSongs.add(song.id);
    }
    this.saveToStorage();
  }

  isLiked(songId: string): boolean {
    return this.likedSongs.has(songId);
  }

  getLikedSongs(): Song[] {
    // In a real app, you'd store full song objects. For now, return empty array
    return [];
  }

  getLikedSongIds(): string[] {
    return Array.from(this.likedSongs);
  }
}

export const playlistManager = new PlaylistManager();