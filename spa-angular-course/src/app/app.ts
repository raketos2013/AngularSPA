import { Component } from '@angular/core';
import { MainMenu } from './shared/components/main-menu/main-menu';
import { Header } from './shared/components/header/header';
import { MainContentPanel } from './shared/components/main-content-panel/main-content-panel';

@Component({
  selector: 'app-root',
  imports: [
    MainMenu,
    Header,
    MainContentPanel
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
