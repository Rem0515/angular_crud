import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list-component',
  imports: [],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css',
})
export class UserListComponent {
  constructor(private readonly router: Router) {}

  onCreate() {
    this.router.navigate(['/user/create'])
  }

  onDetails(userId: string) {
    this.router.navigate(['/user/details', userId])
  }

  onUpdate(userId: string) {
    this.router.navigate(['/user/update', userId])
  }
}
