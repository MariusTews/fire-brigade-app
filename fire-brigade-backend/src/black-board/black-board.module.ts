import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import BlackBoard from 'src/black-board/blackBoard.entity';
import BlackBoardEntry from 'src/black-board/blackBoardEntry.entity';
import { BlackBoardController } from './black-board.controller';
import { BlackBoardService } from './black-board.service';
import { UserModule } from 'src/user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([BlackBoard, BlackBoardEntry]), UserModule],
  providers: [BlackBoardService],
  controllers: [BlackBoardController],
})
export class BlackBoardModule {}
