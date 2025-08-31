import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { WorkTimeService } from './work-time.service';
import WorkTimeDto from './workTimeDto';
import WorkTime from './work-time.entity';

@Controller('workTime')
export class WorkTimeController {
  constructor(private readonly workTimeService: WorkTimeService) {}

  @Post('createWorkTime')
  async createWorkTime(@Body() workTime: WorkTimeDto) {
    return this.workTimeService.createWorkTime(workTime);
  }

  @Get(':id')
  async findAllOfFireBrigade(@Param('id') id: string): Promise<WorkTime[]> {
    return this.workTimeService.findAllOfFireBrigade(id);
  }

  @Delete('deleteWorkTime/:id')
  async deleteWorkTime(@Param('id') id: string) {
    this.workTimeService.deleteWorkTime(id);
  }
}
