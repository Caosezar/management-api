import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  standalone: false
})
export class ButtonComponent {
  @Input() label = 'Clique aqui';
  @Input() color = 'primary';
}
