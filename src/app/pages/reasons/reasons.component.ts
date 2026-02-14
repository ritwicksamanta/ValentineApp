import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reasons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reasons.component.html',
  styleUrls: ['./reasons.component.scss']
})
export class ReasonsComponent {
  private initialized = false;
  private canScroll = true;



  constructor(private router: Router) {
  setTimeout(() => {
    this.initialized = true;
  }, 500); // wait for any fake scroll events
}

  /* ---------- DATA ---------- */

  reasons = [
    { title: 'Your Smile', text: 'It lights up my darkest days and makes everything better.' },
    { title: 'Your Kindness', text: 'The way you care for others inspires me to be a better person.' },
    { title: 'Our Laughter', text: "Moments of pure joy that I wouldn’t trade for the world." }
  ];

  /**
   * STEP MEANING (single source of truth)
   * 0 → Card1
   * 1 → Card2
   * 2 → Card3
   * 3 → Mystery
   * 4 → Popup
   */
  step = 0;

  /* ---------- POPUP ---------- */

  popupVisible = false;
  popupBreaking = false;
  scrollLocked = false;

  /* ---------- TEXT ---------- */

  fullText = `তুমি কি সত্যিই মনে করো
আমার তোমাকে ভালোবাসার জন্য
আর কোনো কারণ দরকার?

কারণটা খুব সহজ…
কারণ তুমি তুমি। ❤️`;

  displayedText = '';
  index = 0;

  /* ---------- PARTICLES ---------- */

particles: { dx: string; dy: string; delay: string }[] = [];


  private createParticles() {
  const count = 28;

  this.particles = Array.from({ length: count }).map((_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const distance = 80 + Math.random() * 80;

    return {
      dx: `${Math.cos(angle) * distance}px`,
      dy: `${Math.sin(angle) * distance}px`,
      delay: `${Math.random() * 0.2}s`
    };
  });
}


  /* ---------- SCROLL ---------- */

  private lastTouchY = 0;
@HostListener('wheel', ['$event'])
onWheel(e: WheelEvent) {
  e.preventDefault();

  if (!this.canScroll) return;
  if (this.scrollLocked || e.deltaY <= 0) return;

  this.next();

  // 🚫 block further wheel bursts
  this.canScroll = false;
  setTimeout(() => {
    this.canScroll = true;
  }, 800);
}



  @HostListener('touchstart', ['$event'])
  onTouchStart(e: TouchEvent) {
    this.lastTouchY = e.touches[0].clientY;
  }

@HostListener('touchend', ['$event'])
onTouchEnd(e: TouchEvent) {

  if (!this.canScroll) return;
  if (this.scrollLocked) return;

  const endY = e.changedTouches[0].clientY;

  if (this.lastTouchY - endY > 40) {
    this.next();

    this.canScroll = false;
    setTimeout(() => {
      this.canScroll = true;
    }, 800);
  }
}



  /* ---------- FLOW ---------- */

  private next() {

    // stop further scrolling once popup started
    if (this.popupVisible) return;

    this.step++;

    // steps 0–3 → cards + mystery only
    if (this.step <= this.reasons.length) return;

    // step 4 → popup
    this.startPopupSequence();
  }

  /* ---------- POPUP SEQUENCE ---------- */

  private startPopupSequence() {
    this.scrollLocked = true;

    this.popupVisible = true;
    this.typeText();

    // break after typing (~7s)
    setTimeout(() => {
      this.createParticles();
      this.popupBreaking = true;
    }, 7000);

    // navigate after particles (~2s later)
    setTimeout(() => {
      this.router.navigate(['/letter']);
    }, 9000);
  }

  private typeText() {
    if (this.index < this.fullText.length) {
      this.displayedText += this.fullText[this.index++];
      setTimeout(() => this.typeText(), 40);
    }
  }
}
