import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  showLogoutModal = false;

  constructor(public authService: AuthService, private router: Router) { }

  get pageTitle(): string {
    if (this.router.url.includes('users')) return 'User Page';
    if (this.router.url.includes('products')) return 'Product Page';
    return 'Dashboard';
  }

  openLogout() {
    this.showLogoutModal = true;
  }

}


