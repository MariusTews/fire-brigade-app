import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import User from 'src/user/user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import UserCredentials from './userCredentials.entity';
import CertifiedCourse from './certifiedCourse.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, UserCredentials, CertifiedCourse])],
  providers: [UserService],
  controllers: [UserController],
  exports: [TypeOrmModule, UserService],
})
export class UserModule {}
