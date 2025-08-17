import { Component } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  isSettingsExpanded = false;

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/auth/login';
  }

  toggleSettings() {
    this.isSettingsExpanded = !this.isSettingsExpanded;
  }

  closeSettings() {
    this.isSettingsExpanded = false;
  }

  onMainNavigationClick() {
    // Close settings menu only when clicking on main navigation items (not settings submenu)
    this.closeSettings();
  }

  onSettingsSubmenuClick() {
    // Don't close settings menu when clicking on settings submenu items
    // This method intentionally does nothing to keep the menu open
  }
}
