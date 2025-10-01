import { Component, OnInit } from '@angular/core';
import { ApiCallService } from '../../services/api-call.service';

@Component({
  selector: 'app-micro',
  standalone: false,
  templateUrl: './micro.component.html',
  styleUrl: './micro.component.scss'
})
export class MicroComponent implements OnInit{
  isStarred = false;
  user: any;

  constructor(
      private apiCallService: ApiCallService
    ) {
    }

  ngOnInit(): void {
    window.addEventListener('setDefaultStarred', (e: any) => {
      this.isStarred = e.detail.app === 'remoteAppOne' ? e.detail.starred : false;
    });

    window.addEventListener('engagement', (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail) {
        this.apiCallService
          .getUsersData()
          .subscribe({
            next: (res) => {
              this.user = res.find((x: any) => x.id == customEvent.detail);
            },
          });
      }
    });
  }
}
