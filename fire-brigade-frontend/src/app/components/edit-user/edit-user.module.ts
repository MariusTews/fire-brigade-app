import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { EditUserComponent } from './edit-user.component';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [EditUserComponent],
  imports: [CommonModule, AppRoutingModule, MatIconModule, MatDialogModule],
})
export class EditUserModule {}
