import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

/**
 * @author Jannis Umbach
 * @description
 * Displays the terms of rights for the user
 */

@Component({
  selector: 'app-terms-of-rights',
  templateUrl: './terms-of-rights.component.html',
  styleUrls: ['./terms-of-rights.component.css'],
})
/**
 * @module components/terms-of-rights/TermsOfRightsComponent
 */
export class TermsOfRightsComponent implements OnInit {
  sourceRoute: string = '';
  constructor(private activeRoute: ActivatedRoute) {}

  ngOnInit() {
    this.sourceRoute = this.activeRoute.snapshot.url[1].path;
  }
}
