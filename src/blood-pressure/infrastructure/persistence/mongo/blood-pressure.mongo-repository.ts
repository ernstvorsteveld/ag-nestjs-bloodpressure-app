import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BloodPressure } from '../../../domain/model/blood-pressure.model';
import { BloodPressureRepository } from '../../../domain/ports/blood-pressure.repository';
import { BloodPressureDocument, BloodPressureEntity } from './schemas/blood-pressure.schema';

@Injectable()
export class BloodPressureMongoRepository implements BloodPressureRepository {
    constructor(
        @InjectModel(BloodPressureEntity.name)
        private readonly bloodPressureModel: Model<BloodPressureDocument>,
    ) { }

    async save(bloodPressure: BloodPressure): Promise<BloodPressure> {
        const createdBloodPressure = new this.bloodPressureModel(bloodPressure);
        const saved = await createdBloodPressure.save();
        return this.toDomain(saved);
    }

    async findAll(): Promise<BloodPressure[]> {
        const documents = await this.bloodPressureModel.find().exec();
        return documents.map((doc) => this.toDomain(doc));
    }

    private toDomain(doc: BloodPressureDocument): BloodPressure {
        return new BloodPressure(
            doc.systolic,
            doc.diastolic,
            doc.heartRate,
            doc.timestamp,
            doc._id.toString(),
        );
    }
}
