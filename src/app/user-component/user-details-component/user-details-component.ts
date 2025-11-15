import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-details-component',
  imports: [],
  templateUrl: './user-details-component.html',
  styleUrl: './user-details-component.css',
})
export class UserDetailsComponent {
  constructor(private readonly router: Router) {}

  onDelete(userId: string) {
    confirm('Are you sure you want to delete this user?')
  }

  onUpdate(userId: string) {
    this.router.navigate(['/user/update', userId])
  }
}
