import { Body, Controller, Get, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { DeploymentService } from './deployment.service';
import CreateDeploymentDto from './createDeploymentDto';
import { FileInterceptor } from '@nestjs/platform-express';
import Deployment from './deployment.entity';

@Controller('deployments')
export class DeploymentController {
  constructor(private readonly deploymentService: DeploymentService) {}

  @Get(':id/all-deployments')
  async getAllDeployments(@Param('id') firebrigadeId: string): Promise<Deployment[]> {
    return await this.deploymentService.findAllDeployments(firebrigadeId);
  }

  @Get(':id')
  async getDeployment(@Param('id') id: string): Promise<Deployment> {
    return await this.deploymentService.findDeployment(id);
  }

  @Get(':id/pictures')
  async getAllPictures(@Param('id') id: string): Promise<any[]> {
    return await this.deploymentService.findAllPictures(id);
  }

  @Post('add-deployment')
  async postAddDeployment(@Body() dto: CreateDeploymentDto) {
    return await this.deploymentService.createDeployment(dto);
  }

  @Post(':id/picture')
  @UseInterceptors(FileInterceptor('picture'))
  async postAddPicture(@UploadedFile() file: Express.Multer.File, @Param('id') id: string) {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      await this.deploymentService.addPicture(id, file);
    }
  }
}
