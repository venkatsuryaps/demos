import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api } from './services/api';
import { Tasks } from "./tasks/tasks";
import { User } from "./users/user/user";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Tasks, User],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


}