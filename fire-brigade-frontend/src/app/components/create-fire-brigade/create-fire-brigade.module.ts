import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { CreateFireBrigadeComponent } from './create-fire-brigade.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';

@NgModule({
  declarations: [CreateFireBrigadeComponent],
  imports: [CommonModule, AppRoutingModule, MatIconModule, MatMenuModule, MatTooltipModule, ReactiveFormsModule],
})
export class CreateFireBrigadeModule {}
