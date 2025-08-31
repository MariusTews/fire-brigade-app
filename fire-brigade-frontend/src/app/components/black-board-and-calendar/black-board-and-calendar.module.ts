import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { BlackBoardAndCalendarComponent } from './black-board-and-calendar.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
@NgModule({
  declarations: [BlackBoardAndCalendarComponent],
  imports: [
    CommonModule,
    AppRoutingModule,
    MatCheckboxModule,
    MatTableModule,
    MatIconModule,
    MatMenuModule,
    ReactiveFormsModule,
  ],
})
export class BlackBoardAndCalendarModule {}
