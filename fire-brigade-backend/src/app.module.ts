import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlackBoardModule } from 'src/black-board/black-board.module';
import BlackBoard from 'src/black-board/blackBoard.entity';
import BlackBoardEntry from 'src/black-board/blackBoardEntry.entity';
import Appointment from './calendar/appointment.entity';
import Calendar from './calendar/calendar.entity';
import { CalendarModule } from './calendar/calendar.module';
import { ChatModule } from './chat/chat.module';
import DistrictChatMap from './chat/districtChatMap.entity';
import FireBrigadeChat from './chat/fireBrigadeChat.entity';
import Message from './chat/message.entity';
import NormalChat from './chat/normalChat.entity';
import Deployment from './deployment/deployment.entity';
import { DeploymentModule } from './deployment/deployment.module';
import DeploymentStorage from './deployment/deploymentStorage.entity';
import CreateFireBrigadeRequest from './fire-brigade/createFireBrigadeRequest.entity';
import { FireBrigadeModule } from './fire-brigade/fire-brigade.module';
import FireBrigade from './fire-brigade/fireBrigade.entity';
import JoinFireBrigadeRequest from './fire-brigade/joinFireBrigadeRequest.entity';
import License from './license/license.entity';
import { LicenseModule } from './license/license.module';
import User from 'src/user/user.entity';
import { UserModule } from 'src/user/user.module';
import Vehicle from './vehicle/vehicle.entity';
import { VehicleModule } from './vehicle/vehicle.module';
import VehicleEquipment from './vehicle/vehicleEquipment.entity';
import Chat from './chat/chat.entity';
import DeploymentPicture from './deployment/deploymentPicture.entity';
import UserCredentials from './user/userCredentials.entity';
import UserCertifiedCourses from './user/certifiedCourse.entity';
import WorkTime from './work-time/work-time.entity';
import { WorkTimeModule } from './work-time/work-time.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',

      // local connection
      host: '127.0.0.1',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'firebrigade',

      synchronize: true, // documentation says this should be "false" for production

      entities: [
        User,
        License,
        BlackBoard,
        BlackBoardEntry,
        Calendar,
        Appointment,
        Chat,
        NormalChat,
        FireBrigadeChat,
        Message,
        DistrictChatMap,
        Deployment,
        DeploymentStorage,
        FireBrigade,
        JoinFireBrigadeRequest,
        CreateFireBrigadeRequest,
        Vehicle,
        VehicleEquipment,
        DeploymentPicture,
        UserCredentials,
        UserCertifiedCourses,
        WorkTime,
      ],
      autoLoadEntities: true,
    }),
    UserModule,
    LicenseModule,
    BlackBoardModule,
    CalendarModule,
    ChatModule,
    FireBrigadeModule,
    DeploymentModule,
    VehicleModule,
    WorkTimeModule,
  ],
})
export class AppModule {}
