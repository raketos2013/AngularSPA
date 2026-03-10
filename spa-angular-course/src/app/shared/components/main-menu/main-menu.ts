import { Component } from '@angular/core';
import { MenuItem } from '../menu-item/menu-item';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-menu',
  imports: [
    MenuItem,
    CommonModule
],
  templateUrl: './main-menu.html',
  styleUrl: './main-menu.scss',
})
export class MainMenu {
  menuItems = [
    { label: 'Home', action: 'home' },
    { label: 'About us', action: 'about' },
    { label: 'Contact', action: 'contact' },
    { label: 'Settings', action: 'settings' }
  ];
  
  onMenuItemClick(item: any) {
    console.log('Click on:', item.label);
  }
}
