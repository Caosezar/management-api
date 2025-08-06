import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from './card/card.component';
import { ButtonComponent } from './button/button.component';
import { UserCardComponent } from './user-card/user.card.component';

@NgModule({
  declarations: [
    CardComponent,
    ButtonComponent,
    UserCardComponent
  ],
  imports: [CommonModule],
  exports: [
    CardComponent,
    ButtonComponent,
    UserCardComponent
  ]
})
export class SharedModule {}
