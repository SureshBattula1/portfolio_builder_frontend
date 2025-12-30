import { Component, signal, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isAuthenticated = signal(false);
  user = signal<any>(null);
  isMenuOpen = signal(false);

  constructor(private router: Router) {}

  ngOnInit() {
    // Check if user is authenticated (you can implement proper auth service later)
    const token = localStorage.getItem('auth_token');
    if (token) {
      this.isAuthenticated.set(true);
      this.user.set({ name: 'John Doe', email: 'john@example.com' });
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu')) {
      this.isMenuOpen.set(false);
    }
  }

  toggleMenu() {
    this.isMenuOpen.update(open => !open);
  }

  logout() {
    localStorage.removeItem('auth_token');
    this.isAuthenticated.set(false);
    this.user.set(null);
    this.router.navigate(['/']);
  }

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }
}
