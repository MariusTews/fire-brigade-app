import { Controller, Get, Param } from '@nestjs/common';
import { LicenseService } from './license.service';
import License from './license.entity';

@Controller('license')
export class LicenseController {
  constructor(private readonly licenseService: LicenseService) {}

  @Get()
  async getLicenses(): Promise<License[]> {
    return await this.licenseService.findAll();
  }

  @Get(':id')
  async getLicense(@Param('id') id: string): Promise<License> {
    return await this.licenseService.findOne(id);
  }
}
