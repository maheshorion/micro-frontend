import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { MicroComponent } from './micro/micro.component';
import { HomeComponent } from './home/home.component';
import { TranslocoRootModule } from './transloco-root.module';
import { EngagementComponent } from './engagement/engagement.component';

@NgModule({
  declarations: [
    AppComponent,
    MicroComponent,
    HomeComponent,
    EngagementComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TranslocoRootModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
