import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AppComponent } from 'src/app/app.component';
import { environment } from 'src/environments/environment';
import { Buffer } from 'buffer';
import FireBrigadePicture from 'src/model/fireBrigadePicture.entity';
import VehiclePicture from 'src/model/vehiclePicture.entity';

/**
 * @author Marius Tews
 * This component provides a gallery function. There are two gallery rows in which the fire brigade station pictures
 * and the vehicle pictures of the fire brigade can be seen. There are buttons to upload new pictures and to delete
 * existing ones.
 */

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
})
/**
 * @module components/gallery/GalleryComponent
 */
export class GalleryComponent implements OnInit {
  stationPictures: FireBrigadePicture[] = [];
  displayedStationPictures: FireBrigadePicture[] = [];
  stationPictureIndex: number = 0;
  vehiclePictures: VehiclePicture[] = [];
  displayedVehiclePictures: VehiclePicture[] = [];
  vehiclePictureIndex: number = 0;
  rowLength: number = 3;

  removeStationPictures: boolean = false;
  removeVehiclePictures: boolean = false;

  removeStationPictureHandler = (event: MouseEvent) => {
    const id: string = (<HTMLElement>event.target).id.split('#')[1];
    this.removeStationPicture(id);
  };

  removeVehiclePictureHandler = (event: MouseEvent) => {
    const id: string = (<HTMLElement>event.target).id.split('#')[1];
    this.removeVehiclePicture(id);
  };

  /**
   * @param appComponent Instance of the AppComponent to get access to global functions.
   * @param http Http client used to send requests to the backend.
   */
  constructor(private appComponent: AppComponent, private http: HttpClient) {}

  /**
   * Starting point of the component. Ensures that the user is logged in and member of a
   * fire brigade. Initializes the screen orientation listener and the gallery rows.
   * @returns If the user is not member of a fire brigade or not even logged in, the method will directly return.
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }

    screen.orientation.addEventListener('change', (event) => {
      this.setRowLength();
      this.decolorUpperDots();
      this.decolorLowerDots();
      this.setStationPictures();
      this.setVehiclePictures();
    });

    this.setRowLength();
    this.getStationPictures();
    this.getVehiclePictures();
  }

  /**
   * Sets the row length (amount of pictures) of each gallery row according to the screen width.
   */
  setRowLength() {
    if (window.innerWidth <= 700) {
      this.rowLength = 1;
    } else if (window.innerWidth <= 900) {
      this.rowLength = 2;
    } else {
      this.rowLength = 3;
    }
  }

  /**
   * Gets the station pictures from the backend and pushes them into an array.
   */
  getStationPictures() {
    this.http
      .get<any[]>(environment.baseurl + 'fire-brigade/' + this.appComponent.getFireBrigadeId() + '/picture')
      .subscribe({
        next: (answer) => {
          this.stationPictures = [];
          for (let element of answer) {
            const buffer = Buffer.from(element.picture);
            const blob = new Blob([buffer], {
              type: 'image',
            });
            const reader = new FileReader();
            reader.onload = (event: any) => {
              this.stationPictures.push({
                id: element.id,
                picture: event.target.result,
              });
            };
            reader.onloadend = () => {
              this.setStationPictures();
            };
            reader.onerror = (event: any) => {
              console.log('File could not be read: ' + event.target.error.code);
            };
            reader.readAsDataURL(blob);
          }
        },
        error: (error) => console.log('Error on get pictures', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   * Gets the vehicle pictures from the backend and pushes them into an array.
   */
  getVehiclePictures() {
    this.http
      .get<any[]>(environment.baseurl + 'vehicles/' + this.appComponent.getFireBrigadeId() + '/picture')
      .subscribe({
        next: (answer) => {
          this.vehiclePictures = [];
          for (let element of answer) {
            const buffer = Buffer.from(element.picture);
            const blob = new Blob([buffer], {
              type: 'image',
            });
            const reader = new FileReader();
            reader.onload = (event: any) => {
              this.vehiclePictures.push({
                id: element.id,
                picture: event.target.result,
              });
            };
            reader.onloadend = () => {
              this.setVehiclePictures();
            };
            reader.onerror = (event: any) => {
              console.log('File could not be read: ' + event.target.error.code);
            };
            reader.readAsDataURL(blob);
          }
        },
        error: (error) => console.log('Error on get pictures', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   * Handles the file input for the station pictures. The chosen picture will be uploaded
   * to the backend if it is in the correct format.
   * @param event File input event. Contains the chosen file.
   */
  handleUpperFileInputChange(event: any) {
    if (event.target.files[0].type === 'image/jpeg' || event.target.files[0].type === 'image/png') {
      let fd = new FormData();
      fd.append('picture', event.target.files[0], event.target.files[0].name);
      this.http
        .post(environment.baseurl + 'fire-brigade/' + this.appComponent.getFireBrigadeId() + '/picture', fd)
        .subscribe({
          complete: () => {
            this.getStationPictures();
          },
          error: (error) => console.log('Error on post picture', `${JSON.stringify(error, null, 3)}`),
        });
    }
  }

  /**
   * Handles the file input for the vehicle pictures. The chosen picture will be uploaded
   * to the backend if it is in the correct format.
   * @param event File input event. Contains the chosen file.
   */
  handleLowerFileInputChange(event: any) {
    if (event.target.files[0].type === 'image/jpeg' || event.target.files[0].type === 'image/png') {
      let fd = new FormData();
      fd.append('picture', event.target.files[0], event.target.files[0].name);
      this.http
        .post(environment.baseurl + 'vehicles/' + this.appComponent.getFireBrigadeId() + '/picture', fd)
        .subscribe({
          complete: () => {
            this.getVehiclePictures();
          },
          error: (error) => console.log('Error on post picture', `${JSON.stringify(error, null, 3)}`),
        });
    }
  }

  /**
   * Moves the station pictures in the given direction.
   * @param direction If False, then direction is left. If True, then it is right.
   */
  moveStationPictures(direction: boolean) {
    this.decolorUpperDots();
    if (direction) {
      if (this.stationPictureIndex + this.rowLength < this.stationPictures.length) {
        this.stationPictureIndex += this.rowLength;
      }
    } else {
      if (this.stationPictureIndex - this.rowLength >= 0) {
        this.stationPictureIndex -= this.rowLength;
      }
    }
    this.setStationPictures();
  }

  /**
   * Sets the displayed station pictures according to the current starting index and row length.
   * Colors the dots below the pictures according to the selection.
   */
  setStationPictures() {
    this.displayedStationPictures = this.stationPictures.slice(
      this.stationPictureIndex,
      Math.min(this.stationPictures.length, this.stationPictureIndex + this.rowLength)
    );
    this.colorUpperDots();
    // If the deleting mode for the station pictures is active, it needs to be reset to
    // ensure that the images which are now displayed are clickable to be deleted.
    if (this.removeStationPictures) {
      this.removeStationPictures = false;
      setTimeout(() => {
        this.initRemoveStationPictures();
      }, 200);
    }
  }

  /**
   * Colors the dots below the station pictures according to the current starting index and row length.
   */
  colorUpperDots() {
    for (
      let i = this.stationPictureIndex;
      i < Math.min(this.stationPictures.length, this.stationPictureIndex + this.rowLength);
      i++
    ) {
      document.getElementById('upper-dot-' + i)?.classList.remove('background-grey');
      document.getElementById('upper-dot-' + i)?.classList.add('background-red');
    }
  }

  /**
   * Decolors all dots below the station pictures to reset them before coloring.
   * This way the previously colored dots do not need to be uncolored specifically.
   */
  decolorUpperDots() {
    for (let i = 0; i < this.stationPictures.length; i++) {
      document.getElementById('upper-dot-' + i)?.classList.remove('background-red');
      document.getElementById('upper-dot-' + i)?.classList.add('background-grey');
    }
  }

  /**
   * Moves the vehicle pictures in the given direction.
   * @param direction If False, then direction is left. If True, then it is right.
   */
  moveVehiclePictures(direction: boolean) {
    this.decolorLowerDots();
    if (direction) {
      if (this.vehiclePictureIndex + this.rowLength < this.vehiclePictures.length) {
        this.vehiclePictureIndex += this.rowLength;
      }
    } else {
      if (this.vehiclePictureIndex - this.rowLength >= 0) {
        this.vehiclePictureIndex -= this.rowLength;
      }
    }
    this.setVehiclePictures();
  }

  /**
   * Sets the displayed vehicle pictures according to the current starting index and row length.
   * Colors the dots below the pictures according to the selection.
   */
  setVehiclePictures() {
    this.displayedVehiclePictures = this.vehiclePictures.slice(
      this.vehiclePictureIndex,
      Math.min(this.vehiclePictures.length, this.vehiclePictureIndex + this.rowLength)
    );
    this.colorLowerDots();
    if (this.removeVehiclePictures) {
      this.removeVehiclePictures = false;
      setTimeout(() => {
        this.initRemoveVehiclePictures();
      }, 200);
    }
  }

  /**
   * Colors the dots below the vehicle pictures according to the current starting index and row length.
   */
  colorLowerDots() {
    for (
      let i = this.vehiclePictureIndex;
      i < Math.min(this.vehiclePictures.length, this.vehiclePictureIndex + this.rowLength);
      i++
    ) {
      document.getElementById('lower-dot-' + i)?.classList.remove('background-grey');
      document.getElementById('lower-dot-' + i)?.classList.add('background-red');
    }
  }

  /**
   * Decolors all dots below the vehicle pictures to reset them before coloring.
   * This way the previously colored dots do not need to be uncolored specifically.
   */
  decolorLowerDots() {
    for (let i = 0; i < this.vehiclePictures.length; i++) {
      document.getElementById('lower-dot-' + i)?.classList.remove('background-red');
      document.getElementById('lower-dot-' + i)?.classList.add('background-grey');
    }
  }

  /**
   * Takes an array of any elements and returns an array of indices to identify each object.
   * Used to be able to directly change the color of the dots below the gallery rows.
   * @param array Any array of elements, of which an array with one index for each element should be returned.
   * @returns An array of indices (from 0 to the length of the input array minus one).
   * @example
   * getIndexArray(['elem1', 'elem2', 'elem3']);
   */
  getIndexArray(array: any[]): number[] {
    const indexArray: number[] = [];
    for (let index in array) {
      indexArray.push(parseInt(index));
    }
    return indexArray;
  }

  /**
   * Initializes the removal of station pictures. The lower half of the screen will be disabled
   * and made less opaque, and the upper images will be made clickable to delete them.
   * If the removal is already initialized, it will be made undone again (so that the user
   * can cancel the removal by clicking the corresponding button again).
   */
  initRemoveStationPictures() {
    if (this.removeStationPictures) {
      this.cleanupRemoveStationPictures();
    } else {
      this.removeStationPictures = true;
      for (let picture of this.displayedStationPictures) {
        let image = document.getElementById('image#' + picture.id);
        image?.classList.add('dark-red-border');
        image?.addEventListener('click', this.removeStationPictureHandler);
      }
      let lowerHeader = document.getElementById('lower-h1');
      lowerHeader?.classList.add('low-opacity', 'disabled');
      let galleryRow = document.getElementById('lower-gallery-row');
      galleryRow?.classList.add('low-opacity', 'disabled');
      let lowerDots = document.getElementById('lower-dots');
      lowerDots?.classList.add('low-opacity');
      let upperDeleteIcon = document.getElementById('upper-delete-icon');
      upperDeleteIcon?.classList.add('delete-icon-pressed');
    }
  }

  /**
   * Sends a delete request to the backend to delete the picture identified by the given id.
   * After a successful removal, the [cleanupRemoveStationPictures]{@link GalleryComponent#cleanupRemoveStationPictures}
   * method will be called.
   * @param id Id of the picture to be deleted.
   */
  removeStationPicture(id: string) {
    this.http.delete(environment.baseurl + 'fire-brigade/picture/' + id).subscribe({
      complete: () => {
        this.cleanupRemoveStationPictures();
        this.stationPictureIndex = 0;
        this.getStationPictures();
      },
      error: (error) => console.log('Error on delete picture', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Makes all changes to the view undone again to clean up the removal of a picture.
   */
  cleanupRemoveStationPictures() {
    for (let picture of this.displayedStationPictures) {
      let image = document.getElementById('image#' + picture.id);
      image?.classList.remove('dark-red-border');
      image?.removeEventListener('click', this.removeStationPictureHandler);
    }
    let lowerHeader = document.getElementById('lower-h1');
    lowerHeader?.classList.remove('low-opacity', 'disabled');
    let galleryRow = document.getElementById('lower-gallery-row');
    galleryRow?.classList.remove('low-opacity', 'disabled');
    let lowerDots = document.getElementById('lower-dots');
    lowerDots?.classList.remove('low-opacity');
    let upperDeleteIcon = document.getElementById('upper-delete-icon');
    upperDeleteIcon?.classList.remove('delete-icon-pressed');
    this.removeStationPictures = false;
  }

  /**
   * Initializes the removal of vehicle pictures. The upper half of the screen will be disabled
   * and made less opaque, and the lower images will be made clickable to delete them.
   * If the removal is already initialized, it will be made undone again (so that the user
   * can cancel the removal by clicking the corresponding button again).
   */
  initRemoveVehiclePictures() {
    if (this.removeVehiclePictures) {
      this.cleanupRemoveVehiclePictures();
    } else {
      this.removeVehiclePictures = true;
      for (let picture of this.displayedVehiclePictures) {
        let image = document.getElementById('image#' + picture.id);
        image?.classList.add('dark-red-border');
        image?.addEventListener('click', this.removeVehiclePictureHandler);
      }
      let upperHeader = document.getElementById('upper-h1');
      upperHeader?.classList.add('low-opacity', 'disabled');
      let galleryRow = document.getElementById('upper-gallery-row');
      galleryRow?.classList.add('low-opacity', 'disabled');
      let upperDots = document.getElementById('upper-dots');
      upperDots?.classList.add('low-opacity');
      let lowerDeleteIcon = document.getElementById('lower-delete-icon');
      lowerDeleteIcon?.classList.add('delete-icon-pressed');
    }
  }

  /**
   * Sends a delete request to the backend to delete the picture identified by the given id.
   * After a successful removal, the [cleanupRemoveVehiclePictures]{@link GalleryComponent#cleanupRemoveVehiclePictures}
   * method will be called.
   * @param id Id of the picture to be deleted.
   */
  removeVehiclePicture(id: string) {
    this.http.delete(environment.baseurl + 'vehicles/picture/' + id).subscribe({
      complete: () => {
        this.cleanupRemoveVehiclePictures();
        this.vehiclePictureIndex = 0;
        this.getVehiclePictures();
      },
      error: (error) => console.log('Error on delete picture', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Makes all changes to the view undone again to clean up the removal of a picture.
   */
  cleanupRemoveVehiclePictures() {
    for (let picture of this.displayedVehiclePictures) {
      let image = document.getElementById('image#' + picture.id);
      image?.classList.remove('dark-red-border');
      image?.removeEventListener('click', this.removeVehiclePictureHandler);
    }
    let upperHeader = document.getElementById('upper-h1');
    upperHeader?.classList.remove('low-opacity', 'disabled');
    let galleryRow = document.getElementById('upper-gallery-row');
    galleryRow?.classList.remove('low-opacity', 'disabled');
    let upperDots = document.getElementById('upper-dots');
    upperDots?.classList.remove('low-opacity');
    let lowerDeleteIcon = document.getElementById('lower-delete-icon');
    lowerDeleteIcon?.classList.remove('delete-icon-pressed');
    this.removeVehiclePictures = false;
  }
}
