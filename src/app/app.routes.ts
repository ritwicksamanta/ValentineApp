import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './pages/welcome/welcome.component';
import { ReasonsComponent } from './pages/reasons/reasons.component';
import { LetterComponent } from './pages/letter/letter.component';
import { NgModule } from '@angular/core';
import { CelebrateComponent } from './pages/celebrate/celebrate.component';

export const routes: Routes = [
  {path:'', component:WelcomeComponent},
  {path:'reasons',component:ReasonsComponent},
  {path:'letter',component:LetterComponent},
  {path:'celebrate',component:CelebrateComponent}
];

@NgModule({
  imports:[RouterModule.forRoot(routes,{scrollPositionRestoration:'enabled'})],
  exports:[RouterModule]
})
export class AppRoutingModule{}
