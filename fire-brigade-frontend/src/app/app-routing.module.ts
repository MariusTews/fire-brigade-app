import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { ChatComponent } from './components/chat/chat.component';
import { AddDeploymentComponent } from './components/add-deployment/add-deployment.component';
import { BlackBoardAndCalendarComponent } from './components/black-board-and-calendar/black-board-and-calendar.component';
import { CreateFireBrigadeComponent } from './components/create-fire-brigade/create-fire-brigade.component';
import { EditUserComponent } from './components/edit-user/edit-user.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { MemberComponent } from './components/member/member.component';
import { MemberOverviewComponent } from './components/member-overview/member-overview.component';
import { OverviewComponent } from './components/overview/overview.component';
import { SearchFireBrigadeComponent } from './components/search-fire-brigade/search-fire-brigade.component';
import { TermsOfRightsComponent } from './components/terms-of-rights/terms-of-rights.component';
import { VehicleComponent } from './components/vehicle/vehicle.component';
import { DeploymentComponent } from './components/deployment/deployment.component';
import { WorkTimeComponent } from './components/work-time/work-time.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'createUser', component: CreateUserComponent },
  { path: 'chat', component: ChatComponent },
  { path: 'chat/:id', component: ChatComponent },
  { path: 'addDeployment', component: AddDeploymentComponent },
  { path: 'blackBoardAndCalendar', component: BlackBoardAndCalendarComponent },
  { path: 'createFireBrigade', component: CreateFireBrigadeComponent },
  { path: 'deployment/:id', component: DeploymentComponent },
  { path: 'editUser', component: EditUserComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'member/:id', component: MemberComponent },
  { path: 'memberOverview', component: MemberOverviewComponent },
  { path: 'overview', component: OverviewComponent },
  { path: 'searchFireBrigade', component: SearchFireBrigadeComponent },
  { path: 'termsOfRights/:sourceRoute', component: TermsOfRightsComponent },
  { path: 'vehicles', component: VehicleComponent },
  { path: 'workTime', component: WorkTimeComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
