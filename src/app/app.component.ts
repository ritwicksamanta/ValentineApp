import { Component, HostListener } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ScrollNavService } from './services/scroll-nav.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private scroll: ScrollNavService, private router: Router) { }


  @HostListener('wheel', ['$event'])
  onWheel(event: WheelEvent) {

    // 🚫 Stop global scrolling on Reasons page
    if (this.router.url.includes('reasons')) {
      return;
    }
    // 🚫 stop global scroll on letter page
    if (this.router.url.includes('letter')) {
      return;
    }
    if (this.router.url.includes('celebrate')) {
      return;
    }


    if (event.deltaY > 0) this.scroll.next();
    else this.scroll.prev();
  }


  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    this.startY = event.touches[0].clientY;
  }


  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent) {

    if (this.router.url.includes('reasons')) {
      return;
    }
    // 🚫 stop global scroll on letter page
    if (this.router.url.includes('letter')) {
      return;
    }
    if (this.router.url.includes('celebrate')) {
      return;
    }


    const endY = event.changedTouches[0].clientY;

    if (this.startY - endY > 50) this.scroll.next();
    else if (endY - this.startY > 50) this.scroll.prev();
  }


  private startY = 0;
}
