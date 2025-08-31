import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { TermsOfRightsModalComponent } from './terms-of-rights-modal.component';
import { AppRoutingModule } from 'src/app/app-routing.module';

@NgModule({
  declarations: [TermsOfRightsModalComponent],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatMenuModule,
    MatCheckboxModule,
    AppRoutingModule,
  ],
})
export class TermsOfRightsModalModule {}
