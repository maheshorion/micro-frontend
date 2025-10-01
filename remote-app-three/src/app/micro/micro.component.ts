import { Component } from '@angular/core';

@Component({
  selector: 'app-micro',
  standalone: false,
  templateUrl: './micro.component.html',
  styleUrl: './micro.component.scss'
})
export class MicroComponent {
  isStarred = false;

  ngOnInit(): void {
    window.addEventListener('setDefaultStarred', (e: any) => {
      this.isStarred = e.detail.app === 'remoteAppThree' ? e.detail.starred : false;
    });
  }
}
