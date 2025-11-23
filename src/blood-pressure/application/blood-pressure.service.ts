import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { BloodPressure } from '../domain/model/blood-pressure.model';
import { BloodPressureRepository } from '../domain/ports/blood-pressure.repository';

@Injectable()
export class BloodPressureService {
    constructor(
        @Inject(BloodPressureRepository)
        private readonly bloodPressureRepository: BloodPressureRepository,
    ) { }

    async create(data: BloodPressure): Promise<BloodPressure> {
        if (data.systolic <= data.diastolic) {
            throw new BadRequestException('Systolic must be greater than Diastolic');
        }
        if (data.heartRate >= 230) {
            throw new BadRequestException('Heart rate must be less than 230');
        }
        const record = {
            ...data,
            timestamp: new Date(),
        };
        return this.bloodPressureRepository.save(record);
    }

    async findAll(): Promise<BloodPressure[]> {
        return this.bloodPressureRepository.findAll();
    }
}
