import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import CreateFireBrigadeRequest from './createFireBrigadeRequest.entity';
import { FireBrigadeController } from './fire-brigade.controller';
import { FireBrigadeService } from './fire-brigade.service';
import FireBrigade from './fireBrigade.entity';
import JoinFireBrigadeRequest from './joinFireBrigadeRequest.entity';
import { DeploymentModule } from 'src/deployment/deployment.module';
import FireBrigadePicture from './fireBrigadePicture.entity';
import VehiclePicture from 'src/vehicle/vehiclePicture.entity';
import { ChatModule } from 'src/chat/chat.module';
import { UserModule } from 'src/user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FireBrigade,
      JoinFireBrigadeRequest,
      CreateFireBrigadeRequest,
      FireBrigadePicture,
      VehiclePicture,
    ]),
    DeploymentModule,
    ChatModule,
    UserModule,
  ],
  providers: [FireBrigadeService],
  controllers: [FireBrigadeController],
  exports: [TypeOrmModule],
})
export class FireBrigadeModule {}
