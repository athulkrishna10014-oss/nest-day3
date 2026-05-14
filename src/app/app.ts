import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Card } from "./card/card";
import { Carosel } from './carosel/carosel';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [Navbar, Card, Carosel, Home, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('athul');
}
