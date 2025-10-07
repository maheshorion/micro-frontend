import {
  Component, ComponentRef, OnDestroy, OnInit,
  Renderer2, ViewChild, ViewContainerRef, ElementRef
} from '@angular/core';
import { MicroFrontendService } from '../../services/micro-frontend.service';
import { ApiCallService } from '../../services/api-call.service';
import { LocaleService } from '../services/locale.service';
import { environment } from '../../environments/environment';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { eventBus } from '../../../../shared/event-bus'; 

@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit, OnDestroy {
  title = 'host-app';
  customEventText: string[] = [];
  serviceText: string[] = [];
  productData: any;
  selectedFormat = '';
  isExpanded = false;
  greeting = '';
  gettingIcon = '';
  user: any;
  activeTab = 'home';
  firstAppOrder: number = 1;
  typedText: string = '';
  fullText: string = '';
  
  @ViewChild('remoteAppOne', { read: ViewContainerRef, static: false }) remoteAppOneContainer!: ViewContainerRef;
  @ViewChild('remoteAppTwo', { read: ViewContainerRef, static: false }) remoteAppTwoContainer!: ViewContainerRef;
  @ViewChild('remoteAppThree', { read: ViewContainerRef, static: false }) remoteAppThreeContainer!: ViewContainerRef;
  @ViewChild('remoteAppFour', { read: ViewContainerRef, static: false }) remoteAppFourContainer!: ViewContainerRef;
  @ViewChild('reactContainer', { read: ViewContainerRef, static: true }) reactContainer!: ViewContainerRef;
  @ViewChild('vueContainer', { static: false }) vueContainer!: ElementRef<HTMLDivElement>;

  private remoteAppOneComponentRef: ComponentRef<any> | null = null;
  private remoteAppTwoComponentRef: ComponentRef<any> | null = null;
  private remoteAppThreeComponentRef: ComponentRef<any> | null = null;
  private remoteAppFourComponentRef: ComponentRef<any> | null = null;

  private vueUnmount: (() => void) | null = null;

  constructor(
    public microFrontendService: MicroFrontendService,
    private apiCallService: ApiCallService,
    private localeService: LocaleService,
    private renderer: Renderer2
  ) {}

  async ngOnInit() {
    this.renderer.addClass(document.body, 'light');

    eventBus.on('vueToAngular', (data: any) => {
      console.log('📩 Received from Vue Remote (Event Bus):', data);
      alert(`Event Bus Message from Vue: ${data.message}`);
    });

    window.addEventListener('vueToAngularCustom', (event: Event) => {
      const customEvent = event as CustomEvent;
      console.log('📨 Received from Vue (Custom Event):', customEvent.detail);
      alert(`Custom Event from Vue: ${customEvent.detail}`);
    });

    window.addEventListener('addParagraphToHost', (event: Event) => {
      const customEvent = event as CustomEvent;
      this.customEventText.push(customEvent.detail);
    });

    window.addEventListener('triggerApiCallToHost', (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail && customEvent.detail > 0) {
        this.apiCallService.getProductDeatilsById(customEvent.detail).subscribe({
          next: (res) => { this.productData = res; }
        });
      }
    });

    this.getUserData(2); 
    this.updateGreeting();
    this.engagementEvent();
  }

  ngOnDestroy(): void {
    if (this.remoteAppOneComponentRef) this.remoteAppOneComponentRef.destroy();
    if (this.remoteAppTwoComponentRef) this.remoteAppTwoComponentRef.destroy();
    if (this.remoteAppThreeComponentRef) this.remoteAppThreeComponentRef.destroy();
    if (this.remoteAppFourComponentRef) this.remoteAppFourComponentRef.destroy();

    if (this.vueUnmount) {
      try { this.vueUnmount(); } catch {}
      this.vueUnmount = null;
    }

    eventBus.off('vueToAngular'); 
    window.removeEventListener('vueToAngularCustom', (event: Event) => {});
    window.removeEventListener('addParagraphToHost', (event: Event) => {});
  }

  async loadRemoteApps() {
    try { await this.loadReactApp(); } 
    catch (err) { console.warn('React remote not available:', err); }

    try { await this.loadVueApp(); } 
    catch (err) { console.warn('Vue remote failed to mount:', err); }

    try {
      if (this.user && this.user.isFirstAppVisible) {
        const remoteAppOneModule = await this.microFrontendService.loadRemoteComponent(
          environment.remoteApps.remote1.port, environment.remoteApps.remote1.name
        );
        this.remoteAppOneContainer.clear();
        this.remoteAppOneComponentRef = this.remoteAppOneContainer.createComponent(remoteAppOneModule.MicroComponent);
        this.remoteAppOneComponentRef.changeDetectorRef.detectChanges();
      }
    } catch (e) { console.warn('Failed loading remote-app-one:', e); }

    try {
      if (this.user && this.user.isSecondAppVisible) {
        const remoteAppTwoModule = await this.microFrontendService.loadRemoteComponent(
          environment.remoteApps.remote2.port, environment.remoteApps.remote2.name
        );
        this.remoteAppTwoContainer.clear();
        this.remoteAppTwoComponentRef = this.remoteAppTwoContainer.createComponent(remoteAppTwoModule.MicroComponent);
        this.remoteAppTwoComponentRef.changeDetectorRef.detectChanges();
      }
    } catch (e) { console.warn('Failed loading remote-app-two:', e); }

    try {
      if (this.user && this.user.isThirdAppVisible) {
        const remoteAppThreeModule = await this.microFrontendService.loadRemoteComponent(
          environment.remoteApps.remote3.port, environment.remoteApps.remote3.name
        );
        this.remoteAppThreeContainer.clear();
        this.remoteAppThreeComponentRef = this.remoteAppThreeContainer.createComponent(remoteAppThreeModule.MicroComponent);
        this.remoteAppThreeComponentRef.changeDetectorRef.detectChanges();
      }
    } catch (e) { console.warn('Failed loading remote-app-three:', e); }

    try {
      if (this.user && this.user.isFourthAppVisible) {
        const remoteAppFourModule = await this.microFrontendService.loadRemoteComponent(
          environment.remoteApps.remote4.port, environment.remoteApps.remote4.name
        );
        this.remoteAppFourContainer.clear();
        this.remoteAppFourComponentRef = this.remoteAppFourContainer.createComponent(remoteAppFourModule.MicroComponent);
        this.remoteAppFourComponentRef.changeDetectorRef.detectChanges();
      }
    } catch (e) { console.warn('Failed loading remote-app-four:', e); }
  }

  async loadReactApp() {
    const reactRemoteAppModule = await loadRemoteModule({
      remoteName: 'mfe1',
      exposedModule: './component',
      remoteEntry: `http://127.0.0.1:3001/remoteEntry.json`
    });

    const ReactModule = await loadRemoteModule({
      remoteName: 'mfe1',
      exposedModule: './react',
      remoteEntry: 'http://127.0.0.1:3001/remoteEntry.json'
    });

    const hostElement = this.reactContainer.element.nativeElement;
    ReactModule.ReactDOM.default.render(
      ReactModule.React.default.createElement(reactRemoteAppModule.App),
      hostElement
    );
  }

  private async loadVueApp() {
    const vueRemote = await loadRemoteModule({
      remoteName: 'vueRemoteApp',
      exposedModule: './mount',
      remoteEntry: 'http://localhost:3003/remoteEntry.json'
    });

    const containerEl = this.vueContainer?.nativeElement;
    if (!containerEl) return;

    containerEl.innerHTML = '';
    vueRemote.mount(containerEl, { title: 'Hello from Angular Host 👋' });
    this.vueUnmount = () => { try { vueRemote.unmount(); } catch {} };

    setTimeout(() => {
      eventBus.emit('angularToVue', { message: 'Hello from Angular Host 🚀' });
    }, 1000);

    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('addParagraphToRemote', { detail: '📡 Hello Vue! From Angular via Custom Event 🚀' })
      );
    }, 1500);
  }

  sendMessageToVue() {
    const payload = { message: '📡 Manual message from Angular Host' };
    console.log('[Angular → Vue]:', payload);
    eventBus.emit('angularToVue', payload);
  }

  updateGreeting(): void {
    const now = new Date();
    const utcHour = now.getUTCHours();

    if (utcHour >= 5 && utcHour < 12) {
      this.greeting = 'Good Morning';
      this.gettingIcon = 'bi bi-cloud-sun-fill';
    } else if (utcHour >= 12 && utcHour < 17) {
      this.greeting = 'Good Afternoon';
      this.gettingIcon = 'bi bi-sun-fill';
    } else {
      this.greeting = 'Good Evening';
      this.gettingIcon = 'bi bi-cloud-moon-fill';
    }
  }

  customEventToRemote() {
    window.dispatchEvent(new CustomEvent('addParagraphToRemote', { 
      detail: "CustomEvent: This text has been generated from host app!" 
    }));
  }

  triggerApiCallToRemote(id: string) {
    window.dispatchEvent(new CustomEvent('triggerApiCallToRemote', { detail: parseInt(id) }));
  }

  engagementEvent() {
    setTimeout(() => {      
      window.dispatchEvent(new CustomEvent('engagement', { detail: this.user?.id }));
    }, 200);
  }

  onChangeFormat(event: any) {
    this.selectedFormat = event.target.value;
    if (this.selectedFormat === 'userPreference') this.markDefaultStar();
  }

  private markDefaultStar() {
    if (this.selectedFormat !== 'userPreference') return;
    const orders = [
      { app: 'remoteAppOne', order: this.getOrder(1) },
      { app: 'remoteAppTwo', order: this.getOrder(2) },
      { app: 'remoteAppThree', order: this.getOrder(3) }
    ];
    const firstApp = orders.reduce((min, curr) => (curr.order < min.order ? curr : min), orders[0]);
    window.dispatchEvent(new CustomEvent('setDefaultStarred', { detail: { app: '', starred: false } }));
    window.dispatchEvent(new CustomEvent('setDefaultStarred', { detail: { app: firstApp.app, starred: true } }));
  }

  getOrder(index: number): number {
    if (this.selectedFormat === 'userPreference') {
      const orderMap: Record<number, number> = { 1: 2, 2: 3, 3: 1, 4: 4 };
      return orderMap[index];
    }
    return index;
  }

  onChangeUser(event: any) {
    const id = parseInt(event.target.value);
    this.getUserData(id);
  }

  getUserData(id: number) {
    this.apiCallService.getUsersData().subscribe({
      next: (res) => {
        this.user = res.find((x: any) => x.id == id);
        this.typedText = '';
        this.fullText = `${this.greeting}, ${this.user?.fullName || ''}`;
        this.startTypingEffect();
        this.loadRemoteApps();
        this.engagementEvent();
      }
    });
  }

  setTheme(theme: string) {
    if (theme == 'Dark') {
      this.renderer.addClass(document.body, 'dark');
      this.renderer.removeClass(document.body, 'light');
    } else if (theme == 'Light') {
      this.renderer.addClass(document.body, 'light');
      this.renderer.removeClass(document.body, 'dark');
    }
  }

  startTypingEffect() {
    let index = 0;
    const speed = 100;
    const typingInterval = setInterval(() => {
      if (index < this.fullText.length) {
        this.typedText += this.fullText.charAt(index);
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);
  }
}
