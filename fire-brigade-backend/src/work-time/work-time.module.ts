import { Module } from '@nestjs/common';
import { WorkTimeController } from './work-time.controller';
import { WorkTimeService } from './work-time.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import WorkTime from './work-time.entity';
import User from 'src/user/user.entity';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WorkTime, User, FireBrigade])],
  controllers: [WorkTimeController],
  providers: [WorkTimeService],
  exports: [TypeOrmModule, WorkTimeService],
})
export class WorkTimeModule {}
