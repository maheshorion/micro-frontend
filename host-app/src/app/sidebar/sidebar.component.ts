import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  @Input() isExpanded = false;
  @Output() isExpandedChange = new EventEmitter<boolean>();
  @Output() themeChange = new EventEmitter<string>();
  currentTheme: string = 'Light';

  toggleSidebar() {
    this.isExpanded = !this.isExpanded;
    this.isExpandedChange.emit(this.isExpanded);
  }

  onThemeChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.currentTheme = selectElement.value;
    this.themeChange.emit(selectElement.value);
	}
}
