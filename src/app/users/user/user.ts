import { Component, signal } from '@angular/core';
import { Api } from '../../services/api';

import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-user',
  imports: [FormsModule,NgFor],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

    users = signal<any[]>([]);
  name = signal('');
  email = signal('');

  constructor(private api: Api) {
    this.loadUsers();
  }

  loadUsers() {
    this.api.getUsers().subscribe(res => {
      this.users.set(res);
    });
  }

  addUser() {
    const user = {
      name: this.name(),
      email: this.email()
    };

    this.api.addUser(user).subscribe(() => {
      this.loadUsers();
      this.name.set('');
      this.email.set('');
    });
  }

  deleteUser(id: number) {
    this.api.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }
}
