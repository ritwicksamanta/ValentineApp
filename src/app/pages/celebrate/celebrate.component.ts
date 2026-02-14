import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-celebrate',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './celebrate.component.html',
  styleUrls: ['./celebrate.component.scss']
})
export class CelebrateComponent implements OnInit {

  showMessage = false;
  //private audio = new Audio('assets/clips/clip.mp3');

  // floating hearts count
  hearts = Array.from({ length: 20 });

  ngOnInit(): void {

    setTimeout(() => {
      this.showMessage = true;
    }, 1500);

  }
}
