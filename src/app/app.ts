import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContryHome } from './shared/components/contry-home/contry-home';
@Component({
  imports: [ContryHome],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('HolideyHubb');
}
