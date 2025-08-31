import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { SearchFireBrigadeComponent } from './search-fire-brigade.component';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { GoogleMapsModule } from '@angular/google-maps';

@NgModule({
  declarations: [SearchFireBrigadeComponent],
  imports: [
    CommonModule,
    AppRoutingModule,
    MatIconModule,
    MatMenuModule,
    MatListModule,
    MatTableModule,
    MatTooltipModule,
    GoogleMapsModule,
  ],
})
export class SearchFireBrigadeModule {}
