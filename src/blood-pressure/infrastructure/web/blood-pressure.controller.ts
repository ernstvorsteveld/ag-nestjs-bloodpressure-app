import { Body, Controller, Get, Post } from '@nestjs/common';
import { BloodPressureService } from '../../application/blood-pressure.service';
import { BloodPressure } from '../../domain/model/blood-pressure.model';

@Controller('blood-pressure')
export class BloodPressureController {
    constructor(private readonly bloodPressureService: BloodPressureService) { }

    @Post()
    async create(@Body() data: BloodPressure): Promise<BloodPressure> {
        return this.bloodPressureService.create(data);
    }

    @Get()
    async findAll(): Promise<BloodPressure[]> {
        return this.bloodPressureService.findAll();
    }
}
