import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MemberOverviewModule } from './components/member-overview/member-overview.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddDeploymentModule } from './components/add-deployment/add-deployment.module';
import { BlackBoardAndCalendarModule } from './components/black-board-and-calendar/black-board-and-calendar.module';
import { ChatModule } from './components/chat/chat.module';
import { CreateFireBrigadeModule } from './components/create-fire-brigade/create-fire-brigade.module';
import { CreateUserModule } from './components/create-user/create-user.module';
import { DeploymentModule } from './components/deployment/deployment.module';
import { EditUserModule } from './components/edit-user/edit-user.module';
import { GalleryModule } from './components/gallery/gallery.module';
import { HomeModule } from './components/home/home.module';
import { MemberModule } from './components/member/member.module';
import { OverviewModule } from './components/overview/overview.module';
import { SearchFireBrigadeModule } from './components/search-fire-brigade/search-fire-brigade.module';
import { TermsOfRightsModule } from './components/terms-of-rights/terms-of-rights.module';
import { VehicleModule } from './components/vehicle/vehicle.module';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { EditUserDialogModule } from './components/edit-user/dialogs/edit-user-dialog/edit-user-dialog.module';
import { environment } from 'src/environments/environment';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';
import { TermsOfRightsModalModule } from './components/home/modals/terms-of-rights-modal/terms-of-rights-modal.module';
import { TasksModule } from './components/tasks/tasks.module';
import { CalendarModule } from './components/calendar/calendar.module';
import { WorkTimeModule } from './components/work-time/work-time.module';

const config: SocketIoConfig = {
  url: environment.baseurl,
  options: {},
};

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    AddDeploymentModule,
    BlackBoardAndCalendarModule,
    ChatModule,
    CreateFireBrigadeModule,
    CreateUserModule,
    DeploymentModule,
    EditUserModule,
    GalleryModule,
    HomeModule,
    MemberModule,
    MemberOverviewModule,
    TasksModule,
    CalendarModule,
    OverviewModule,
    SearchFireBrigadeModule,
    TermsOfRightsModule,
    VehicleModule,
    EditUserDialogModule,
    TermsOfRightsModalModule,
    WorkTimeModule,
    SocketIoModule.forRoot(config),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
