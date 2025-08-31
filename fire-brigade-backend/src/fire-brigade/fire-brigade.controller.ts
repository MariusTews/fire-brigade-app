import { Body, Controller, Delete, Get, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FireBrigadeService } from './fire-brigade.service';
import CreateFireBrigadeDto from './createFireBrigadeDto';
import JoinFireBrigadeDto from './joinFireBrigadeDto';
import FireBrigadeListItem from './fireBrigadeListItem';
import ConfirmCreateRequestDto from './confirmCreateRequestDto';
import { FileInterceptor } from '@nestjs/platform-express';
import User from 'src/user/user.entity';

@Controller('fire-brigade')
export class FireBrigadeController {
  constructor(private readonly fireBrigadeService: FireBrigadeService) {}

  @Get()
  async getAllFireBrigadesAndCreateRequests(): Promise<FireBrigadeListItem[]> {
    return await this.fireBrigadeService.findAll();
  }

  @Get('all')
  async getAllFireBrigades(): Promise<any> {
    return await this.fireBrigadeService.findAllFireBrigades();
  }

  @Get(':id')
  async getFireBrigade(@Param('id') id: string): Promise<any> {
    return await this.fireBrigadeService.find(id);
  }

  @Get('requests/:id')
  async getFireBrigadeRequests(@Param('id') id: string): Promise<any> {
    return await this.fireBrigadeService.findRequests(id);
  }

  @Get(':id/picture')
  async getAllPictures(@Param('id') id: string): Promise<any[]> {
    return await this.fireBrigadeService.findAllPictures(id);
  }

  @Get(':id/members')
  async getAllMembers(@Param('id') id: string): Promise<User[]> {
    return await this.fireBrigadeService.findAllMembers(id);
  }

  @Get('address/all')
  async getAllAdresses(): Promise<any> {
    return await this.fireBrigadeService.findAllAdresses();
  }

  @Post()
  async postCreateRequest(@Body() dto: CreateFireBrigadeDto) {
    return await this.fireBrigadeService.createRequest(dto);
  }

  @Post('confirm')
  async postConfirmCreateRequest(@Body() dto: ConfirmCreateRequestDto): Promise<any> {
    return await this.fireBrigadeService.confirmCreateRequest(dto);
  }

  @Post('join')
  async postJoinRequest(@Body() dto: JoinFireBrigadeDto) {
    await this.fireBrigadeService.createJoinRequest(dto);
  }

  @Post('requests/decline')
  async postDeclineRequest(@Body() dto: JoinFireBrigadeDto) {
    this.fireBrigadeService.declineRequest(dto);
  }

  @Post('requests/accept')
  async postAcceptRequest(@Body() dto: JoinFireBrigadeDto): Promise<any> {
    return this.fireBrigadeService.acceptRequest(dto);
  }

  @Post(':id/picture')
  @UseInterceptors(FileInterceptor('picture'))
  async postPicture(@UploadedFile() file: Express.Multer.File, @Param('id') id: string) {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      await this.fireBrigadeService.addPicture(file, id);
    }
  }

  @Delete('picture/:pictureId')
  async deletePicture(@Param('pictureId') pictureId: string) {
    return await this.fireBrigadeService.deletePicture(pictureId);
  }
}
