import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MicroComponent } from './micro/micro.component';
import { HomeComponent } from './home/home.component';
import { EngagementComponent } from './engagement/engagement.component';

const routes: Routes = [
  { path: '', component: MicroComponent },
  { path: 'home', component: HomeComponent },
  { path: 'engagement', component: EngagementComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
