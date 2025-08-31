import { Module } from '@nestjs/common';
import { DeploymentController } from './deployment.controller';
import { DeploymentService } from './deployment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import Deployment from './deployment.entity';
import DeploymentStorage from './deploymentStorage.entity';
import { UserModule } from 'src/user/user.module';
import DeploymentPicture from './deploymentPicture.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Deployment, DeploymentStorage, DeploymentPicture]), UserModule],
  controllers: [DeploymentController],
  providers: [DeploymentService],
  exports: [TypeOrmModule],
})
export class DeploymentModule {}
