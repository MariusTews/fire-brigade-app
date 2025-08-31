import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { RouterModule } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { OverviewComponent } from './overview.component';
import { GoogleMapsModule } from '@angular/google-maps';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { TasksModule } from '../tasks/tasks.module';
import { TasksComponent } from '../tasks/tasks.component';
import { CalendarComponent } from '../calendar/calendar.component';
import { CalendarModule } from '../calendar/calendar.module';

@NgModule({
  declarations: [OverviewComponent, TasksComponent, CalendarComponent],
  imports: [
    CommonModule,
    AppRoutingModule,
    RouterModule,
    MatMenuModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    GoogleMapsModule,
    MatTableModule,
    NgxChartsModule,
    TasksModule,
    CalendarModule,
  ],
})
export class OverviewModule {}
