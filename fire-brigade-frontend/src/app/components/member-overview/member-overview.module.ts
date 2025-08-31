import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { MemberOverviewComponent } from './member-overview.component';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  declarations: [MemberOverviewComponent],
  imports: [CommonModule, AppRoutingModule, MatTableModule, MatIconModule, MatButtonModule],
})
export class MemberOverviewModule {}
