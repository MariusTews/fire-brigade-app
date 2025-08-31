import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkTimeComponent } from './work-time.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@NgModule({
  declarations: [WorkTimeComponent],
  imports: [CommonModule, MatSlideToggleModule, MatIconModule, AppRoutingModule, MatInputModule, MatSnackBarModule],
})
export class WorkTimeModule {}
