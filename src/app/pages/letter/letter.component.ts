import { Component, OnInit ,ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MusicService } from '../../services/music.service';


@Component({
  selector: 'app-letter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './letter.component.html',
  styleUrls: ['./letter.component.scss']
})
export class LetterComponent implements OnInit {

  constructor(private router: Router,private music:MusicService) {}
  @ViewChild('writingArea') writingArea!: ElementRef<HTMLDivElement>;


  fullText = `Hi Puchku ❤️

I know everything happened a little suddenly…
and maybe the moment wasn’t perfect.

But in this short time,
you’ve become someone truly special to me.
Someone I look forward to talking to every day,
someone whose presence makes even the simplest moments feel warm.

There is a calmness in you…
a quiet happiness I didn’t even realize I was missing.

And today, I just want to say this honestly—
I don’t want this to be just a moment.
I want to be there for you,
to stand beside you,
to care for you,
and to keep choosing you… every single day.

Because what I feel for you
is something real, gentle, and deeply true. 💗`

  displayedText = '';
  index = 0;
  showProposal = false;

  /** feather position */
  featherX = 0;
  featherY = 0;

  ngOnInit() {
    this.typeText();
  }

  private typeText() {
  if (this.index < this.fullText.length) {
    this.displayedText += this.fullText[this.index++];

    // wait for DOM update, then scroll smoothly
    setTimeout(() => {
      this.scrollToBottom();
      this.typeText();
    }, 35);

  } else {
    setTimeout(() => this.showProposal = true, 900);
  }
}
private scrollToBottom() {
  if (!this.writingArea) return;

  const el = this.writingArea.nativeElement;

  window.scrollTo({
    top: el.offsetTop + el.scrollHeight,
    behavior: 'smooth'
  });
}


  /** crude but effective cursor tracking */
  private updateFeatherPosition() {
    const charsPerLine = 38;
    const lineHeight = 34;

    const line = Math.floor(this.displayedText.length / charsPerLine);
    const col = this.displayedText.length % charsPerLine;

    this.featherX = col * 12;
    this.featherY = line * lineHeight;
  }

showBlast = false;

onYes() {
  // show animation first
  this.showBlast = true;
  this.music.play();
  // navigate after animation finishes
  setTimeout(() => {
    this.router.navigate(['/celebrate']);
  }, 1800);
}

  /* ---------- NO BUTTON PLAY ---------- */
/* ---------- NO BUTTON ESCAPE SYSTEM ---------- */

noTransform = 'translate(0, 0)';
trickyMessage = '';
/* ---------- NO BUTTON LIMIT ---------- */

noAttempts = 0;
noGone = false;
yesGrow = false;


private messages = [
  "Are you sure? 🥺",
  "Think again… I’ll wait ❤️",
  "Hmm… your heart said Yes 💖",
  "Nice try… destiny disagrees 😌",
  "You can’t escape love that easily ✨",
  "I’ll keep asking forever anyway 💌"
];

/* detect cursor getting close */
onMouseMove(event: MouseEvent) {
  const btn = document.querySelector('.no-btn') as HTMLElement;
  if (!btn) return;

  const rect = btn.getBoundingClientRect();

  const distanceX = Math.abs(event.clientX - (rect.left + rect.width / 2));
  const distanceY = Math.abs(event.clientY - (rect.top + rect.height / 2));

  /* if cursor is near → escape */
  if (distanceX < 80 && distanceY < 60) {
    this.jumpNo();
  }
}

/* jump to random place */
jumpNo() {
  if (this.noGone) return;

  this.noAttempts++;

  // After 12 tries → remove No button
  if (this.noAttempts >= 12) {
    this.noGone = true;
    this.yesGrow = true;
    this.trickyMessage = "Maybe your heart already chose Yes 💖";
    return;
  }

  const x = Math.random() * 220 - 110;
  const y = Math.random() * 120 - 60;

  this.noTransform = `translate(${x}px, ${y}px)`;

  this.trickyMessage =
    this.messages[Math.floor(Math.random() * this.messages.length)];
}


/* block click completely */
preventNoClick(event: Event) {
  event.preventDefault();
  event.stopPropagation();
  this.jumpNo();
}

}
