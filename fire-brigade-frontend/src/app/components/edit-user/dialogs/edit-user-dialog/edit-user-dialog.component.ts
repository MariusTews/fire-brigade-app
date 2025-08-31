import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import Constants from 'src/util/constants';

/**
 * @author Jannis Umbach
 * @description
 * This component is used to display the edit user dialog. It contains input fields to change attributes of a user based on the edit mode.
 */

@Component({
  selector: 'app-edit-user-dialog',
  templateUrl: './edit-user-dialog.component.html',
  styleUrls: ['./edit-user-dialog.component.css'],
})
/**
 * @module components/edit-user/dialogs/EditUserDialogComponent
 */
export class EditUserDialogComponent implements OnInit {
  data: any = {};
  userPositions = Constants.USERPOSITIONS;
  certifiedCourse: any;

  formGroupName = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
  });
  formGroupPassword = new FormGroup({
    password: new FormControl('', [Validators.required, Validators.maxLength(32)]),
  });
  formGroupPosition = new FormGroup({
    position: new FormControl('', [Validators.required]),
  });
  formGroupUsername = new FormGroup({
    username: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9_-]*'),
    ]),
  });

  formGroupPhone = new FormGroup({
    phone: new FormControl('', [Validators.required, Validators.maxLength(16), Validators.pattern('[0-9]*')]),
  });

  formGroupAddress = new FormGroup({
    street: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    houseNumber: new FormControl('', [
      Validators.required,
      Validators.maxLength(8),
      Validators.pattern('[0-9]*[a-z]*'),
    ]),
    postalCode: new FormControl('', [Validators.required, Validators.maxLength(8), Validators.pattern('[0-9]*')]),
    city: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
  });

  formGroupCertifiedCourses = new FormGroup({
    name: new FormControl('', [Validators.required]),
    acquiredAt: new FormControl('', [
      Validators.required,
      // Validators.maxLength(32),
      // Validators.pattern('[A-Za-z0-9_-]*'),
    ]),
    file: new FormControl('', [Validators.required]),
  });

  /**
   *
   * @param dialogRef instance of the MatDialogRef to close the dialog
   * @param data input data for the dialog -> contains the edit mode and the user data
   */
  constructor(public dialogRef: MatDialogRef<EditUserDialogComponent>, @Inject(MAT_DIALOG_DATA) data: any) {
    this.data = data;
  }

  /**
   * @description
   * Is called when the component is initialized.
   * Sets the formGroups based on the edit mode.
   */
  ngOnInit() {
    switch (this.data.editMode) {
      case 'name':
        this.formGroupName.get('firstName')?.setValue(this.data.firstname);
        this.formGroupName.get('lastName')?.setValue(this.data.lastname);
        break;
      case 'password':
        break;
      case 'position':
        this.formGroupPosition.get('position')?.setValue(this.data.position);
        break;
      case 'username':
        this.formGroupUsername.get('username')?.setValue(this.data.username);
        break;
      case 'phone':
        this.formGroupPhone.get('phone')?.setValue(this.data.phone);
        break;
      case 'address':
        this.formGroupAddress.get('street')?.setValue(this.data.street);
        this.formGroupAddress.get('houseNumber')?.setValue(this.data.houseNumber);
        this.formGroupAddress.get('postalCode')?.setValue(this.data.postalCode);
        this.formGroupAddress.get('city')?.setValue(this.data.city);
        break;
      case 'certifiedCourses':
        // this.certifiedCourses = [...this.data.courses];
        // this.updatedCertifiedCourses = [...this.data.courses];
        break;
      case 'profilePicture':
        break;
      default:
        throw new Error(`Invalid edit mode: ${this.data.editMode}`);
    }
  }

  /**
   * @description
   * Closes the dialog and returns the changed data (based on the current edit mode).
   */
  save() {
    if (this.data.editMode == 'name') {
      this.dialogRef.close({
        firstName: this.formGroupName.controls.firstName.value,
        lastName: this.formGroupName.controls.lastName.value,
      });
    } else if (this.data.editMode == 'position') {
      this.dialogRef.close({
        position: this.formGroupPosition.controls.position.value,
      });
    } else if (this.data.editMode == 'username') {
      this.dialogRef.close({
        username: this.formGroupUsername.controls.username.value,
      });
    } else if (this.data.editMode == 'password') {
      this.dialogRef.close({
        password: this.formGroupPassword.controls.password.value,
      });
    } else if (this.data.editMode == 'profilePicture') {
      this.dialogRef.close({
        profilePicture: null,
      });
    } else if (this.data.editMode == 'phone') {
      this.dialogRef.close({
        phone: this.formGroupPhone.controls.phone.value,
      });
    } else if (this.data.editMode == 'address') {
      this.dialogRef.close({
        street: this.formGroupAddress.controls.street.value,
        houseNumber: this.formGroupAddress.controls.houseNumber.value,
        postalCode: this.formGroupAddress.controls.postalCode.value,
        city: this.formGroupAddress.controls.city.value,
      });
    } else if (this.data.editMode == 'certifiedCourses') {
      this.dialogRef.close({
        name: this.formGroupCertifiedCourses.controls.name.value,
        acquiredAt: this.formGroupCertifiedCourses.controls.acquiredAt.value,
        file: this.certifiedCourse,
      });
    }
  }

  /**
   *
   * @param position position which was selected by the user
   * @description
   * Sets the position in the formGroupPosition to the given position.
   */
  selectPosition(position: string) {
    this.formGroupPosition.get('position')?.setValue(position);
  }

  /**
   *
   * @param event event of the file input
   * @description
   * Handles the file input change event for the profile picture (png/jpeg) and the certified courses (pdf).
   */
  handleFileInputChange(event: any) {
    if (this.data.editMode == 'profilePicture') {
      this.dialogRef.close({
        profilePicture: event.target.files[0],
      });
    } else if (this.data.editMode == 'certifiedCourses') {
      if (event.target.files.length == 0) {
        this.formGroupCertifiedCourses.get('file')?.setValue('');
      } else {
        this.formGroupCertifiedCourses.get('file')?.setValue('uploaded');
        this.certifiedCourse = event.target.files[0];
      }
    }
  }
}
