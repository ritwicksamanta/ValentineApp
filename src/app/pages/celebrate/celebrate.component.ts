import { Component, OnInit } from '@angular/core';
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

  // floating hearts count
  hearts = Array.from({ length: 20 });

  ngOnInit(): void {
    // delay message for cinematic reveal
    setTimeout(() => {
      this.showMessage = true;
    }, 1500);
  }
}
