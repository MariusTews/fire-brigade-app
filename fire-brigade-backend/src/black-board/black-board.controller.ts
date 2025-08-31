import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BlackBoardService } from './black-board.service';
import PostBlackBoardEntryDto from './postBlackBoardEntryDto';
import BlackBoardEntry from './blackBoardEntry.entity';
import AssignEntryDto from './assignEntryDto';

@Controller('black-board')
export class BlackBoardController {
  constructor(private readonly blackBoardService: BlackBoardService) {}

  @Get(':id')
  async getEntries(@Param('id') fireBrigadeId: string): Promise<BlackBoardEntry[]> {
    return await this.blackBoardService.findAll(fireBrigadeId);
  }

  @Post('new/:id')
  async postEntry(@Param('id') fireBrigadeId: string, @Body() dto: PostBlackBoardEntryDto) {
    return await this.blackBoardService.createEntry(fireBrigadeId, dto);
  }

  @Post('finish/:entryId')
  async postFinishEntry(@Param('entryId') entryId: string) {
    return await this.blackBoardService.finishEntry(entryId);
  }

  @Post('assign')
  async postAssignEntry(@Body() dto: AssignEntryDto) {
    return await this.blackBoardService.assignEntry(dto);
  }
}
