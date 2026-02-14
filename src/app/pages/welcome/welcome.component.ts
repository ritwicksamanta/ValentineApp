import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent {
  hearts=Array.from({length:24});
  constructor(private router: Router) {}

  startJourney() {
    this.router.navigate(['/reasons']);
  }
}
