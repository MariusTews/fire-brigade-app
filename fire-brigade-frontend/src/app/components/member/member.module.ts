import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { MemberComponent } from './member.component';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [MemberComponent],
  imports: [CommonModule, AppRoutingModule, MatIconModule],
})
export class MemberModule {}
