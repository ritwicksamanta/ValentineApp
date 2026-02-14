import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ScrollNavService {
  private pages = ['', 'reasons','letter','celebrate'];
  private index = 0;
  private locked = false;
  constructor(private router:Router) { }

  next(){
    if(this.locked||this.index>=this.pages.length-1) return ;
    this.locked=true;
    this.index++;
    this.router.navigate([this.pages[this.index]]);
    setTimeout(()=>this.locked=false,1000);
  }

  prev(){
    if (this.locked || this.index <= 0) return;

    this.locked = true;
    this.index--;
    this.router.navigate([this.pages[this.index]]);

    setTimeout(() => this.locked = false, 1000);
  }
}
