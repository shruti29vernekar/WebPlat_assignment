import { Component } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchText: string = '';
  totalUsers = 0;
  limit = 10;
  currentPage = 1;
  totalPages = 0;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers() {
    const skip = (this.currentPage - 1) * this.limit;

    this.userService.getUsers(this.limit, skip).subscribe({
      next: (res) => {
        this.users = res.users;
        this.filteredUsers = res.users;
        this.totalUsers = res.total;
        this.totalPages = Math.ceil(this.totalUsers / this.limit);
      },
      error: (err) => {
        console.error('Error fetching users', err);
      }
    });
  }

  searchUser() {
    const text = this.searchText.toLowerCase();
    this.filteredUsers = this.users.filter(user =>
      user.firstName.toLowerCase().includes(text) ||
      user.lastName.toLowerCase().includes(text)
    );
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.fetchUsers();
  }
}
