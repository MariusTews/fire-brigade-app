import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehicleController } from './vehicle.controller';
import Vehicle from './vehicle.entity';
import { VehicleService } from './vehicle.service';
import VehicleEquipment from './vehicleEquipment.entity';
import { FireBrigadeModule } from 'src/fire-brigade/fire-brigade.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Vehicle, VehicleEquipment]),
        FireBrigadeModule
    ],
    providers: [VehicleService],
    controllers: [VehicleController]
})
export class VehicleModule { }
