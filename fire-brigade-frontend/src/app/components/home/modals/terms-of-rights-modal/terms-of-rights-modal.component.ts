import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AppComponent } from 'src/app/app.component';

@Component({
  selector: 'app-terms-of-rights-modal',
  templateUrl: './terms-of-rights-modal.component.html',
  styleUrls: ['./terms-of-rights-modal.component.css'],
})
export class TermsOfRightsModalComponent implements OnInit {
  data: any;
  constructor(public dialogRef: MatDialogRef<TermsOfRightsModalComponent>, @Inject(MAT_DIALOG_DATA) data: any) {
    this.data = data;
  }

  ngOnInit() {}

  onDeclineTermsOfRights() {
    this.dialogRef.close({
      accepted: false,
    });
  }

  onAcceptTermsOfRights() {
    this.dialogRef.close({
      accepted: true,
    });
  }

  viewTermsOfRights() {
    console.log('view terms of rights');
    // console.log(this.data);
    this.dialogRef.close({});
    // this.appComponent.routeTo('termsOfRights');
  }
}
