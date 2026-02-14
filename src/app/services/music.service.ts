import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MusicService {

  private audio = new Audio('assets/clips/clip.mp3');
  private started = false;

  constructor() {
    this.audio.loop = true;
    this.audio.volume = 0.35;
  }

  play() {
    if (!this.started) {
      this.started = true;
      this.audio.play().catch(() => {});
    }
  }

  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.started = false;
  }
}
