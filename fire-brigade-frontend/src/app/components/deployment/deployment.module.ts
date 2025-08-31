import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { GoogleMapsModule } from '@angular/google-maps';
import { MatIconModule } from '@angular/material/icon';
import { DeploymentComponent } from './deployment.component';

@NgModule({
  declarations: [DeploymentComponent],
  imports: [CommonModule, AppRoutingModule, GoogleMapsModule, MatIconModule],
})
export class DeploymentModule {}
