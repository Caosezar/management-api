import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface User {
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  standalone: false
})
export class UserCardComponent {
  @Input() user!: User;
  @Output() edit = new EventEmitter<void>();
}
