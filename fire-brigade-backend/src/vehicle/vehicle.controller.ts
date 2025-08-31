import { Body, Controller, Delete, Get, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import Vehicle from './vehicle.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import PostVehicleDto from './postVehicleDto';
import EditVehicleDto from './editVehicleDto';
import PostEquipmentDto from './postEquipmentDto';
import EditEquipmentDto from './editEquipmentDto';

@Controller('vehicles')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Get(':fireBrigadeId')
  async getVehicles(@Param('fireBrigadeId') id: string): Promise<Vehicle[]> {
    return this.vehicleService.findAllVehicles(id);
  }

  @Get(':id/picture')
  async getAllPictures(@Param('id') id: string): Promise<any[]> {
    return await this.vehicleService.findAllPictures(id);
  }

  @Post()
  async postVehicle(@Body() dto: PostVehicleDto) {
    await this.vehicleService.createOne(dto);
  }

  @Post(':id/edit')
  async postEditVehicle(@Param('id') id: string, @Body() dto: EditVehicleDto) {
    await this.vehicleService.updateOne(dto, id);
  }

  // add equipment
  @Post(':vehicleId/equipment')
  async postEquipment(@Param('vehicleId') id: string, @Body() dto: PostEquipmentDto) {
    await this.vehicleService.createEquipment(dto, id);
  }

  // edit equipment
  @Post('equipment/:equipmentId')
  async postEditEquipment(@Param('equipmentId') id: string, @Body() dto: EditEquipmentDto) {
    await this.vehicleService.updateEquipment(dto, id);
  }

  @Post(':id/picture')
  @UseInterceptors(FileInterceptor('picture'))
  async postPicture(@UploadedFile() file: Express.Multer.File, @Param('id') id: string) {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      await this.vehicleService.addPicture(file, id);
    }
  }

  @Delete('picture/:pictureId')
  async deletePicture(@Param('pictureId') pictureId: string) {
    return await this.vehicleService.deletePicture(pictureId);
  }
}
