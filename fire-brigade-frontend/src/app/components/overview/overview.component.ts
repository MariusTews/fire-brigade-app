import { Component, OnInit, OnDestroy } from '@angular/core';
import { MarkerProperties } from 'src/util/MarkerProperties';
import OverviewDeploymentsListItem from 'src/util/OverviewDeploymentsListItem';
import { AppComponent } from 'src/app/app.component';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { MapInfoWindow, MapMarker } from '@angular/google-maps';

/**
 * @author Jannis Umbach
 * @description
 * This page is after the login the main page of the application. It displays several informations about the fire brigade
 * and the user can interact with some of the informations, like create a new deplyoment or view the details of a deployment, view the map,
 * view statistics, etc.
 */

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
})
/**
 * @module components/overview/OverviewComponent
 */
export class OverviewComponent implements OnDestroy, OnInit {
  //map
  mapZoom = 12;
  defaultLocation: google.maps.LatLngLiteral = {
    lat: 51.312801,
    lng: 9.481544,
  };
  center: google.maps.LatLngLiteral = this.defaultLocation;
  markers: MarkerProperties[] = [];
  geocoder: google.maps.Geocoder = new google.maps.Geocoder();
  fireBrigadeAddress: string[] = [];

  //statistics
  amountOfUsers: number = 0;
  loadStatistics: boolean = false;
  chart: any;

  //Deployments list
  displayedColumns = ['date', 'name'];
  deploymentsData: OverviewDeploymentsListItem[] = [];
  rawDeployments: OverviewDeploymentsListItem[] = []; // used to re-fill the table on screen orientation change
  listSize: number = 1;

  //chart
  name = 'Angular';
  width: number = 700;
  height: number = 300;
  fitContainer: boolean = false;
  view: [number, number] = [600, 400];

  // options and inits for the chart
  showXAxis = true;
  showYAxis = true;
  gradient = true;
  showLegend = true;
  showXAxisLabel = false;
  xAxisLabel = 'Wochentage';
  showYAxisLabel = true;
  yAxisLabel = 'Einsätze / Tag';
  timeline = true;
  doughnut = true;
  showLabels = true;
  statisticsData: any = [
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
    { name: '', value: 0 },
  ];
  colorScheme: any = {
    domain: ['#f99b7d'],
  };

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient) {}

  /**
   *
   * @returns if the user is not logged in ==> app component will route to home / if the user is not in a fire brigade ==> app component will route to searchFireBrigade
   * @description
   * Will be called when the component is initialized. It checks if the user is logged in and if the user is in a fire brigade. Otherwise the user will be redirected to the login page or the searchFireBrigade page.
   * Adds a dummy item to the deployments list to be able to get the list item height in computeListSize(). Adds a screen orientation listener to re-fill the deployments list on screen orientation change.
   * Gets the deployments from the backend and fills the deployments list with the data. Adds a marker to the map and sets the amount of users in the fire brigade.
   */
  ngOnInit(): void {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }
    // add a dummy item to be able to get the list item height in computeListSize()
    this.deploymentsData.push(new OverviewDeploymentsListItem());

    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.padDeployments(this.rawDeployments);
      });
    });

    this.addMarker();
    this.setUserAmountInformation();
    this.getDeployments();
  }

  /**
   * @description
   * Gets the amount of users in the fire brigade from the backend.
   */
  setUserAmountInformation() {
    this.httpClient.get<any>(environment.baseurl + 'users').subscribe({
      next: (answer) => {
        for (let user of answer) {
          if (user.fireBrigade == this.appComponent.getCookie('fireBrigadeId')) {
            this.amountOfUsers++;
          }
        }
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  /**
   * @description
   * Gets the deployments of the firebrigade from the backend and puts the data into the fillDeployments() function.
   */
  getDeployments() {
    this.httpClient
      .get<any>(environment.baseurl + "deployments/" + this.appComponent.getCookie('fireBrigadeId') + '/all-deployments' )
      .subscribe({
        next: (answer) => {
          this.fillDeployments(answer);
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  /**
   *
   * @param answer the answer from the backend --> list of deployments
   * @description
   * Fills the deployments list with the data from the backend. Sorts the deployments by date. Puts the raw deploymentslist into the padDeployments() function to fill the list with dummy items.
   * Calls the fillStatistics() function to fill the statistics.
   */
  fillDeployments(answer: any[]) {
    this.deploymentsData = [];
    for (let i = 0; i < answer.length; i++) {
      this.deploymentsData.push({
        id: answer[i].deploymentId,
        date: new Date(answer[i].date).toLocaleString([], {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }),
        unformattedDate: new Date(answer[i].date),
        title: answer[i].deploymentTitle,
      });
    }
    // newer deployments first
    this.deploymentsData.sort((a, b) => {
      const dateA = new Date(a.unformattedDate);
      const dateB = new Date(b.unformattedDate);
      return dateB.getTime() - dateA.getTime();
    });
    this.rawDeployments = [...this.deploymentsData]; // save the list without pad items
    this.padDeployments(this.deploymentsData);
    this.fillStatistics(answer);
  }

  /**
   *
   * @param deployments the raw deployments list
   * @description
   * Pads the deployments list with dummy items to fill the list so the amount of items fills the visible list size.
   */
  padDeployments(deployments: any[]) {
    this.deploymentsData = [...deployments];
    this.computeListSize();
    const size: number = this.deploymentsData.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        this.deploymentsData.push(new OverviewDeploymentsListItem());
      }
    }
    this.deploymentsData = [...this.deploymentsData];
  }

  /**
   * @description
   * Computes the list size (amount of items in the list) based on the dimensions of the list container and the list item height.
   */
  computeListSize() {
    const height: number = Math.floor(document.querySelector('#deployments-list')?.clientHeight!);
    const headerHeight: number = Math.floor(document.querySelector('#list-header')?.clientHeight!);
    const itemHeight: number = Math.floor(document.getElementsByClassName('list-item').item(0)?.clientHeight!);
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }

  /**
   *
   * @param answer the answer from the backend --> list of deployments
   * @description
   * Fills the statistics with the data from the backend. The statistics show the amount of deployments per day in the last 14 days.
   */
  fillStatistics(answer: any) {
    for (let i = 14; i >= 0; i--) {
      let day = new Date();
      day.setDate(day.getDate() - i);
      this.statisticsData[14 - i].name = day.toLocaleDateString();
      for (let deployment of answer) {
        let deploymentDate = new Date(deployment.date);
        if (deploymentDate.toLocaleDateString() == day.toLocaleDateString()) {
          this.statisticsData[14 - i].value = this.statisticsData[14 - i].value + 1;
        }
      }
    }
    setTimeout(() => {
      // somehow this causes an error when also displaying the tasks when no timeout is used.
      this.loadStatistics = true;
    }, 300);
  }

  ngOnDestroy(): void {}

  /**
   * @description
   * Adds a marker to the map. The marker is the fire brigade location.
   */
  addMarker(): void {
    this.httpClient.get<any>(environment.baseurl + 'users/' + this.appComponent.getCookie('userId')).subscribe({
      next: (answer) => {
        this.fireBrigadeAddress = [
          answer.user.fireBrigade.address.split(',')[0],
          answer.user.fireBrigade.address.split(',')[1],
        ];
        this.geocoder.geocode({ address: answer.user.fireBrigade.address }, (results: any, status) => {
          if (results != null) {
            let location: any = results[0].geometry.location;
            this.markers.push({
              position: {
                lat: location.lat(),
                lng: location.lng(),
              },
              label: {
                color: '#000000',
                text: ' ',
              },
              title: answer.user.fireBrigade.name,
              id: '',
              options: { icon: 'assets/img/fire-station.png' }, //animation: google.maps.Animation.BOUNCE
            });
            this.center = location;
          }
        });
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  routeTo(route: string) {
    this.appComponent.routeTo(route);
  }

  /**
   *
   * @param id the id of the deployment
   * @description
   * Routes to the deployment details page.
   */
  showDeployment(id: string): void {
    this.routeTo('deployment/' + id);
  }

  /**
   *
   * @param marker the marker that was clicked
   * @param infoWindow the info window that should be opened
   * @description
   * Opens the info window when the user clicks on the map marker.
   */
  public openInfoWindow(marker: MapMarker, infoWindow: MapInfoWindow) {
    infoWindow.open(marker);
  }
}
