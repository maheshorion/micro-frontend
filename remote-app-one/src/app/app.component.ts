import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiCallService } from '../services/api-call.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'remote-app-one';
  customEventText: string[] = [];
  serviceText: string[] = [];
  productData: any;

  constructor(
    private apiCallService: ApiCallService
  ) {
  }

  ngOnInit(): void {
    window.addEventListener('addParagraphToRemote', (event: Event) => {
      const customEvent = event as CustomEvent;
      this.customEventText.push(customEvent.detail);
    });
    window.addEventListener('triggerApiCallToRemote', (event: Event) => {
      debugger;
      const customEvent = event as CustomEvent;
      if (customEvent.detail && customEvent.detail > 0) {
        this.apiCallService
          .getProductDeatilsById(customEvent.detail)
          .subscribe({
            next: (res) => {
              this.productData = res;
            },
          });
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('addParagraphToRemote', (event: Event) => {});
  }

  customEventToHost() {
    window.dispatchEvent(
      new CustomEvent('addParagraphToHost', {
        detail: 'CustomEvent: This text has been generated from remote app!',
      })
    );
  }

  triggerApiCallToHost(id: string) {
    window.dispatchEvent(
      new CustomEvent('triggerApiCallToHost', { detail: parseInt(id) })
    );
  }
}
