
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {

  isMenuOpen = signal(false);
  isDarkMode = signal(false);

  constructor() {
    const savedTheme = localStorage.getItem('portfolio-theme');

    this.isDarkMode.set(savedTheme === 'dark');
    this.applyTheme();
  }

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  toggleTheme() {
    this.isDarkMode.update(value => !value);
    this.applyTheme();
  }

  applyTheme() {
    document.body.classList.toggle('dark-mode', this.isDarkMode());
    localStorage.setItem(
      'portfolio-theme',
      this.isDarkMode() ? 'dark' : 'light'
    );
  }
}
