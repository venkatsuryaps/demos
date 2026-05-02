import { Component, signal } from '@angular/core';
import { Tasksapi } from '../services/tasksapi';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-tasks',
  imports: [NgIf],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  protected readonly title = signal('Demo');
  loading = signal(false);
  message = signal('');

  constructor(private tasksapi: Tasksapi) { }

  callBackend() {
    this.loading.set(true);
    this.message.set('');

    this.tasksapi.getList().subscribe({
      next: (res) => {
        this.message.set(res.join(', '));
        this.loading.set(false);
      },
      error: () => {
        this.message.set('Server error ❌');
        this.loading.set(false);
      }
    });
  }

  getTime() {
  this.loading.set(true);
  this.message.set('');


  this.tasksapi.getTime().subscribe({
    next: (res) => {
      this.message.set(res);
      this.loading.set(false);
    },
    error: () => {
      this.message.set('Error ❌');
      this.loading.set(false);
    }
  });
}
clearMessage(){
   this.loading.set(false);
  this.message.set('');
}
}
