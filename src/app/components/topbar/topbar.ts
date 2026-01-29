import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../../services/api'; 

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topbar.html'
})
export class TopbarComponent {
  api = inject(Api);
  isNotificationsMenuOpen = false;
  isProfileMenuOpen = false;
  isDark = false;

  toggleNotificationsMenu() {
    this.isNotificationsMenuOpen = !this.isNotificationsMenuOpen;
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (this.isDark) {
      document.documentElement.classList.add('theme-dark');
    } else {
      document.documentElement.classList.remove('theme-dark');
    }
  }

  toggleSideMenu() {
    
    console.log('Abriendo menú lateral...');
  }
}