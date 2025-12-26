// Target interface - what the client expects
interface MediaPlayer {
  play(fileName: string): void;
}

// Adaptee - existing class with incompatible interface
class AdvancedMediaPlayer {
  playMp4(fileName: string): void {
    console.log(`Playing MP4 file: ${fileName}`);
  }

  playMkv(fileName: string): void {
    console.log(`Playing MKV file: ${fileName}`);
  }
}

// Adapter - this is the Adapter pattern, making AdvancedMediaPlayer compatible with MediaPlayer
class MediaAdapter implements MediaPlayer {
  private advancedPlayer: AdvancedMediaPlayer;

  constructor() {
    this.advancedPlayer = new AdvancedMediaPlayer();
  }

  play(fileName: string): void {
    if (fileName.endsWith(".mp4")) {
      this.advancedPlayer.playMp4(fileName);
    } else if (fileName.endsWith(".mkv")) {
      this.advancedPlayer.playMkv(fileName);
    } else {
      console.log(`Unsupported format: ${fileName}`);
    }
  }
}

// Client code
class AudioPlayer implements MediaPlayer {
  play(fileName: string): void {
    if (fileName.endsWith(".mp3")) {
      console.log(`Playing MP3 file: ${fileName}`);
    } else if (fileName.endsWith(".mp4") || fileName.endsWith(".mkv")) {
      const adapter = new MediaAdapter();
      adapter.play(fileName);
    } else {
      console.log(`Unsupported format: ${fileName}`);
    }
  }
}

// Usage example
const player = new AudioPlayer();
player.play("song.mp3");
player.play("video.mp4");
player.play("movie.mkv");
