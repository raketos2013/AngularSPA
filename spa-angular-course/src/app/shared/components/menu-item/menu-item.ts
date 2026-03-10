import { Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-menu-item',
  imports: [],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.scss',
})
export class MenuItem {
   @Input() label: string = '';
   @Output() onClick = new EventEmitter<void>();
}
