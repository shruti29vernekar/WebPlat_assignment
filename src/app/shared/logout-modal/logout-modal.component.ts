import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout-modal',
  templateUrl: './logout-modal.component.html',
  styleUrls: ['./logout-modal.component.css']
})
export class LogoutModalComponent {
  constructor(private router: Router) {}

  confirmLogout() {
    localStorage.removeItem('token');   // Clear JWT
    this.router.navigate(['/login']);   // Redirect to Login
  }
}
