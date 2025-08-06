import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'management-api';
  user = { name: 'Caio Lima', email: 'caio@email.com' };
  onEdit() {
    console.log('Edit button clicked');
  }
}
