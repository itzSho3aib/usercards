import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-user-cards',
  imports: [CommonModule, FormsModule],
      
  templateUrl: './user-cards.html',
  styleUrl: './user-cards.css'
})
export class UserCards {
  searchText: string = '';

  users = [
    {
      username: 'Lina Hassan',
      email: 'lina.hassan@example.com',
      phone: '+20 111 222 333',
      birthdate: '1993-04-12',
      role: 'User',
      image: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      username: 'Omar Farouk',
      email: 'omar.farouk@example.com',
      phone: '+20 122 456 7890',
      birthdate: '1989-08-21',
      role: 'Admin',
      image: 'https://randomuser.me/api/portraits/men/45.jpg'
    },
    {
      username: 'Sara Ibrahim',
      email: 'sara.ibrahim@example.com',
      phone: '+20 101 987 6543',
      birthdate: '1995-11-03',
      role: 'Moderator',
      image: 'https://randomuser.me/api/portraits/women/65.jpg'
    },
    {
      username: 'Ali Kamal',
      email: 'ali.kamal@example.com',
      phone: '+20 106 111 5566',
      birthdate: '1990-07-14',
      role: 'User',
      image: 'https://randomuser.me/api/portraits/men/55.jpg'
    },
    {
      username: 'Nour El-Deen',
      email: 'nour.eldeen@example.com',
      phone: '+20 114 222 7788',
      birthdate: '1987-01-28',
      role: 'Admin',
      image: 'https://randomuser.me/api/portraits/men/71.jpg'
    },
    {
      username: 'Huda Saleh',
      email: 'huda.saleh@example.com',
      phone: '+20 115 333 4455',
      birthdate: '1996-05-09',
      role: 'User',
      image: 'https://randomuser.me/api/portraits/women/32.jpg'
    }
  ];

  getRoleClass(role: string): string {
    switch (role) {
      case 'Admin':
        return 'bg-danger';
      case 'User':
        return 'bg-success';
      case 'Moderator':
        return 'bg-warning text-dark';
      default:
        return 'bg-secondary';
    }
  }

  get filteredUsers() {
    return this.users.filter(user =>
      user.username.toLowerCase().includes(this.searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  clearSearch() {
    this.searchText = '';
  }
}
