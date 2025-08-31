import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AppComponent } from 'src/app/app.component';
import { environment } from 'src/environments/environment';
import { MarkerProperties } from 'src/util/MarkerProperties';
import { Buffer } from 'buffer';
import { Router } from '@angular/router';
import { MapInfoWindow, MapMarker } from '@angular/google-maps';

/**
 * @author Jannis Umbach
 * @description
 * Used to display a deployment with detailed information, pictures and a map.
 */

@Component({
  selector: 'app-deployment',
  templateUrl: './deployment.component.html',
  styleUrls: ['./deployment.component.css'],
})
/**
 * @module components/deployment/DeploymentComponent
 */
export class DeploymentComponent implements OnInit {
  //map
  mapZoom = 14;
  defaultLocation: google.maps.LatLngLiteral = {
    lat: 51.312801,
    lng: 9.481544,
  };
  center: google.maps.LatLngLiteral = this.defaultLocation;
  markers: MarkerProperties[] = [];
  geocoder: google.maps.Geocoder = new google.maps.Geocoder();

  //deployment
  displayedDeployment: any = {};

  //pictures
  pictureIndex: number = 0;
  displayedPictures: File[] = [];
  rowLength: number = 3;
  pictures: File[] = [];

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   * @param router Router to to get information about the current route
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient, private router: Router) {}

  /**
   *
   * @returns if the user is not authorized or not a member of a fire brigade
   * @description
   * Is called when the component is initialized. Checks if the user is authorized and if he is a member of a fire brigade.
   * If the user is authorized and a member of a fire brigade, the deployment and the pictures are loaded from the backend.
   * Also the row length (for the pictures) is set based on the screen size. Sets an event listener for orientation changes.
   */
  async ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }
    // navigator.geolocation.getCurrentPosition((position) => {
    //   this.center = {
    //     lat: position.coords.latitude,
    //     lng: position.coords.longitude,
    //   };
    // });

    screen.orientation.addEventListener('change', (event) => {
      console.log('Orientation changed!');
      this.setRowLength();
      this.decolorDots();
      this.setPictures();
    });

    this.setRowLength();
    this.getDeploymentPictures();
    this.getDeployments();
  }

  /**
   * @description
   * Sends a request to the backend to get the deployment with the id from the url.
   * If the request was successful, the deployment is saved in the displayedDeployment variable and a mapmarker with the
   * position of the deployment is added to the map.
   */
  getDeployments() {
    let url = this.router.url.split('/');
    let deploymentId = url[url.length - 1];
    this.httpClient.get<any>(environment.baseurl + 'deployments/' + deploymentId).subscribe({
      next: (answer) => {
        this.displayedDeployment = {
          title: answer.deploymentTitle,
          date: new Date(answer.date).toLocaleString([], {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }),
          description: answer.description,
          address:
            answer.location.split(';')[0] +
            ' ' +
            answer.location.split(';')[1] +
            ', ' +
            answer.location.split(';')[2] +
            ' ' +
            answer.location.split(';')[3],
          involvedUsers: answer.involvedUsers.map((user: any) => user.name.split(';').slice(0, 2).join(' ')).join(', '),
        };
        this.addMarker(this.displayedDeployment);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  /**
   * @description
   * Sets the row length (for the pictures) based on the screen size.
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
   * @description
   * Sends a request to the backend to get the pictures of the deployment with the id from the url.
   * If the request was successful, the pictures are saved in the pictures variable and the first pictures are displayed.
   */
  getDeploymentPictures() {
    let url = this.router.url.split('/');
    let deploymentId = url[url.length - 1];
    this.httpClient.get<any>(environment.baseurl + 'deployments/' + deploymentId + '/pictures').subscribe({
      next: (answer) => {
        for (let element of answer) {
          const buffer = Buffer.from(element);
          const blob = new Blob([buffer], {
            type: 'image',
          });
          const reader = new FileReader();
          reader.onload = (event: any) => {
            this.pictures.push(event.target.result);
          };
          reader.onloadend = () => {
            this.setPictures();
          };
          reader.onerror = (event: any) => {
            console.log('File could not be read: ' + event.target.error.code);
          };
          reader.readAsDataURL(blob);
        }
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  /**
   * @description
   * Sets the pictures which are displayed based on the pictureIndex and the rowLength.
   */
  setPictures() {
    this.displayedPictures = this.pictures.slice(
      this.pictureIndex,
      Math.min(this.pictures.length, this.pictureIndex + this.rowLength)
    );
    this.colorDots();
  }

  /**
   * @description
   * Colors the dots which are displayed based on the pictureIndex and the rowLength.
   * The dots which are currently displayed are colored red, the others are colored grey.
   */
  colorDots() {
    for (let i = this.pictureIndex; i < Math.min(this.pictures.length, this.pictureIndex + this.rowLength); i++) {
      document.getElementById('dot-' + i)?.classList.remove('background-grey');
      document.getElementById('dot-' + i)?.classList.add('background-red');
    }
  }

  /**
   *
   * @param deployment deployment which should be displayed on the map
   * @description
   * Adds a mapmarker with the position of the deployment to the map.
   */
  addMarker(deployment: any): void {
    this.geocoder.geocode({ address: deployment.address }, (results: any, status) => {
      if (status == 'OK') {
        if (results != null) {
          let location: any = results[0].geometry.location;
          this.center = location;
          this.markers.push({
            position: {
              lat: location.lat(),
              lng: location.lng(),
            },
            label: {
              color: '#000000',
              text: ' ',
            },
            title: deployment.title,
            id: '',
            options: { icon: 'assets/img/fire-station.png' }, //animation: google.maps.Animation.BOUNCE
          });
        }
      } else {
        alert('Geocode was not successful for the following reason: ' + status);
      }
    });
  }

  /**
   *
   * @param direction direction in which the pictures should be moved
   * @description
   * Moves the pictures in the given direction.
   */
  movePictures(direction: boolean): void {
    this.decolorDots();
    if (direction) {
      if (this.pictureIndex + this.rowLength < this.pictures.length) {
        this.pictureIndex += this.rowLength;
      }
    } else {
      if (this.pictureIndex - this.rowLength >= 0) {
        this.pictureIndex -= this.rowLength;
      }
    }
    this.setPictures();
  }

  /**
   * @description
   * Decolors all dots --> colors all dots grey
   */
  decolorDots() {
    for (let i = 0; i < this.pictures.length; i++) {
      document.getElementById('dot-' + i)?.classList.remove('background-red');
      document.getElementById('dot-' + i)?.classList.add('background-grey');
    }
  }

  /**
   *
   * @param array array to get the indices from
   * @returns array with the indices of the given array
   * @example getIndexArray([1,223,76]) returns [0,1,2]
   * @description
   * Returns an array with the indices of the given array.
   *
   */
  getIndexArray(array: any[]): number[] {
    const indexArray: number[] = [];
    for (let index in array) {
      indexArray.push(parseInt(index));
    }
    return indexArray;
  }

  /**
   *
   * @param marker marker which was clicked
   * @param infoWindow infoWindow which should be opened
   * @description
   * Is called when the user clicks on the map marker. Opens the given infoWindow at the given marker.
   */
  public openInfoWindow(marker: MapMarker, infoWindow: MapInfoWindow) {
    infoWindow.open(marker);
  }
}
